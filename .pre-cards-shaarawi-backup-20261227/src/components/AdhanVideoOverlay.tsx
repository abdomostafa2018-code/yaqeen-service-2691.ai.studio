import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
  Download,
  Check,
  SkipForward,
  WifiOff,
  SlidersHorizontal,
  Timer,
  Minus,
  Plus,
} from 'lucide-react';
import { saveCardAsImage } from '../utils/saveCardImage';
import type { NotificationSettings } from '../types';
import { ADHAN_VOICES, IQAMAH_AUDIO_URL, POST_ADHAN_DUA_AUDIO_URL } from '../data/adhanVoices';
import {
  type AdhanCue,
  type AdhanPhase,
  POST_ADHAN_DUA_CUES,
  buildScaledAdhanCues,
  clampSyncOffsetMs,
  findCueIndexAtTime,
  formatPlaybackTime,
  getCueTemplateSet,
  getDefaultAdhanSyncOffset,
  getSavedAdhanSyncOffset,
  saveAdhanSyncOffset,
} from '../data/adhanCues';
import { unlockAudioEngine } from '../utils/sound';
import {
  YA_STOP_AUDIO_EVENT,
  getCachedAudioObjectUrl,
  isAudioCachedOffline,
  saveAudioOffline,
  speakArabicMale,
  stopAllAppAudio,
  toAudioProxyUrl,
} from '../utils/audioSpeech';
import { isAndroidNative } from '../lib/androidBridge';

const ADHAN_CACHE_NAME = 'yaqeen-adhan-audio-v2';

const ADHAN_SCENES = [
  '/src/assets/images/bg_mosque_grand_1797926591526.jpg',
  '/src/assets/images/card_bg_mosque_sunset_1797841386747.jpg',
  '/src/assets/images/card_eid_adha_kaaba_night_1797841936850.jpg',
  '/src/assets/images/card_bg_starry_mihrab_1797841387050.jpg',
];

const DUA_SCENES = [
  '/src/assets/images/verse_video_dawn_1797793091189.jpg',
  '/src/assets/images/card_bg_dawn_valley_1797841388072.jpg',
  '/src/assets/images/card_bg_starry_mihrab_1797841387050.jpg',
];

const FULL_DUA_TEXT =
  'اللَّهُمَّ رَبَّ هَٰذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ، إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ.';

const PARTICLES = [
  { left: '12%', bottom: '8%', size: 4, dur: 9, delay: 0 },
  { left: '24%', bottom: '18%', size: 3, dur: 11, delay: 1.5 },
  { left: '38%', bottom: '10%', size: 5, dur: 10, delay: 0.8 },
  { left: '52%', bottom: '14%', size: 3, dur: 13, delay: 2.2 },
  { left: '65%', bottom: '6%', size: 4, dur: 9.5, delay: 3.1 },
  { left: '78%', bottom: '20%', size: 3, dur: 12, delay: 0.4 },
  { left: '88%', bottom: '12%', size: 5, dur: 10.5, delay: 2.6 },
  { left: '46%', bottom: '24%', size: 2.5, dur: 8.5, delay: 4.0 },
];

type AudioSyncState = 'idle' | 'loading' | 'buffering' | 'ready' | 'playing' | 'paused' | 'ended';

interface AdhanVideoOverlayProps {
  isOpen: boolean;
  label: string;
  isFajr?: boolean;
  initialPhase?: 'adhan' | 'dua';
  voiceId: NotificationSettings['adhanVoiceId'];
  volume: number;
  autoPostDua: boolean;
  onSelectVoice: (voiceId: NotificationSettings['adhanVoiceId']) => void;
  onChangeVolume: (vol: number) => void;
  onClose: () => void;
}

function formatOffsetLabel(offsetMs: number): string {
  const sec = offsetMs / 1000;
  if (Math.abs(sec) < 0.01) return '0.00ث';
  return `${sec > 0 ? '+' : ''}${sec.toFixed(2)}ث`;
}

export function AdhanVideoOverlay({
  isOpen,
  label,
  isFajr = false,
  initialPhase = 'adhan',
  voiceId,
  volume,
  autoPostDua,
  onSelectVoice,
  onChangeVolume,
  onClose,
}: AdhanVideoOverlayProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);
  const activeBlobUrlRef = useRef<string | null>(null);
  const rafIdRef = useRef<number | null>(null);

  // Live refs used by native <audio> event listeners to avoid ANY stale closure
  const isOpenRef = useRef(isOpen);
  const phaseRef = useRef<AdhanPhase>(initialPhase);
  const voiceIdRef = useRef<NotificationSettings['adhanVoiceId']>(voiceId);
  const isFajrRef = useRef(isFajr);
  const autoPostDuaRef = useRef(autoPostDua);
  const labelRef = useRef(label);
  const volumeRef = useRef(volume);
  const mutedRef = useRef(false);
  const duaUsingAudioRef = useRef(false);
  const duaAttemptRef = useRef(0);
  const iqamahAttemptRef = useRef(0);
  const streamAttemptRef = useRef(0);
  const adhanChainRef = useRef<string[]>([]);
  const durationRef = useRef(0);
  const offsetMsRef = useRef<number>(getSavedAdhanSyncOffset(voiceId));
  const cuesRef = useRef<AdhanCue[]>([]);
  const hasMovedRef = useRef(false);
  const lastCueIdxRef = useRef<number>(-1);
  const lastReportedTimeRef = useRef<number>(-1);
  const syncTestActiveRef = useRef(false);
  const onCloseRef = useRef(onClose);

  const [phase, setPhase] = useState<AdhanPhase>(initialPhase);
  const [activeVoiceId, setActiveVoiceId] = useState<NotificationSettings['adhanVoiceId']>(voiceId);
  const [sceneIdx, setSceneIdx] = useState(0);
  // -1 means waiting until audio.currentTime actually begins advancing (prevents freezing on "Allahu Akbar")
  const [phraseIdx, setPhraseIdx] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [syncState, setSyncState] = useState<AudioSyncState>('idle');
  const [audioErrorMsg, setAudioErrorMsg] = useState<string | null>(null);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [duaSpeaking, setDuaSpeaking] = useState(false);
  const [isVoiceCached, setIsVoiceCached] = useState(false);
  const [cachingVoice, setCachingVoice] = useState(false);
  const [offsetMs, setOffsetMs] = useState<number>(() => getSavedAdhanSyncOffset(voiceId));
  const [showSyncTools, setShowSyncTools] = useState(false);
  const [syncTestActive, setSyncTestActive] = useState(false);
  const [visitedCueIndices, setVisitedCueIndices] = useState<number[]>([]);

  const selectedVoice = useMemo(
    () => ADHAN_VOICES.find((v) => v.id === activeVoiceId) ?? ADHAN_VOICES[0],
    [activeVoiceId]
  );

  const effectiveIsFajr = useMemo(
    () => Boolean(isFajr || selectedVoice.isFajr),
    [isFajr, selectedVoice.isFajr]
  );

  const scaledCues = useMemo(
    () => buildScaledAdhanCues(phase, activeVoiceId, effectiveIsFajr, duration),
    [phase, activeVoiceId, effectiveIsFajr, duration]
  );

  const activeScenes = phase === 'dua' ? DUA_SCENES : ADHAN_SCENES;
  const activeCue = phraseIdx >= 0 && phraseIdx < scaledCues.length ? scaledCues[phraseIdx] : null;
  const totalCueCount = scaledCues.length || getCueTemplateSet(phase, effectiveIsFajr).cues.length;

  // Keep live refs synchronized with React state/props
  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);
  useEffect(() => {
    voiceIdRef.current = activeVoiceId;
  }, [activeVoiceId]);
  useEffect(() => {
    isFajrRef.current = effectiveIsFajr;
  }, [effectiveIsFajr]);
  useEffect(() => {
    autoPostDuaRef.current = autoPostDua;
  }, [autoPostDua]);
  useEffect(() => {
    labelRef.current = label;
  }, [label]);
  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);
  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);
  useEffect(() => {
    offsetMsRef.current = offsetMs;
  }, [offsetMs]);
  useEffect(() => {
    cuesRef.current = scaledCues;
  }, [scaledCues]);
  useEffect(() => {
    syncTestActiveRef.current = syncTestActive;
  }, [syncTestActive]);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Sync external voiceId prop into local activeVoiceId + saved calibration offset
  useEffect(() => {
    setActiveVoiceId(voiceId);
    const savedOffset = getSavedAdhanSyncOffset(voiceId);
    offsetMsRef.current = savedOffset;
    setOffsetMs(savedOffset);
  }, [voiceId]);

  const stopRafLoop = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  const revokeActiveBlob = useCallback(() => {
    if (activeBlobUrlRef.current) {
      try {
        URL.revokeObjectURL(activeBlobUrlRef.current);
      } catch {
        // ignore
      }
      activeBlobUrlRef.current = null;
    }
  }, []);

  const recomputeScaledCues = useCallback((nextDurationSec: number) => {
    const validDur = Number.isFinite(nextDurationSec) && nextDurationSec > 0 ? nextDurationSec : 0;
    durationRef.current = validDur;
    setDuration(validDur);
    const nextCues = buildScaledAdhanCues(
      phaseRef.current,
      voiceIdRef.current,
      isFajrRef.current,
      validDur
    );
    cuesRef.current = nextCues;
    return nextCues;
  }, []);

  /**
   * Core single source of truth tying displayed Adhan cue directly to `audio.currentTime`.
   * Called from native `timeupdate`, `seeking`, `seeked`, `play`, `playing`, `pause`,
   * `loadedmetadata`, `durationchange`, `ended`, and the active-playback rAF loop.
   */
  const syncFromAudioElement = useCallback(
    (audio: HTMLAudioElement | null, options?: { forceShow?: boolean; isSeeking?: boolean; isEnded?: boolean }) => {
      if (!audio) return;
      if (phaseRef.current === 'dua' && !duaUsingAudioRef.current) return;

      const rawDur = audio.duration;
      let activeDur = durationRef.current;
      if (Number.isFinite(rawDur) && rawDur > 0 && Math.abs(rawDur - activeDur) > 0.05) {
        activeDur = rawDur;
        recomputeScaledCues(rawDur);
      }

      const ct = Number.isFinite(audio.currentTime) && audio.currentTime >= 0 ? audio.currentTime : 0;

      // Defer revealing the first phrase only while audio hasn't moved at all; show immediately once ct >= 0.02s
      if (options?.isSeeking || ct >= 0.02 || options?.isEnded || options?.forceShow) {
        hasMovedRef.current = true;
      }

      // Throttle React state updates for time readout (~100ms precision) to avoid jank
      if (
        options?.isSeeking ||
        options?.isEnded ||
        options?.forceShow ||
        Math.abs(ct - lastReportedTimeRef.current) >= 0.09
      ) {
        lastReportedTimeRef.current = ct;
        setCurrentTime(ct);
        if (activeDur > 0) {
          setProgress(Math.min(100, Math.max(0, (ct / activeDur) * 100)));
        }
      }

      if (!hasMovedRef.current) {
        if (lastCueIdxRef.current !== -1) {
          lastCueIdxRef.current = -1;
          setPhraseIdx(-1);
        }
        return;
      }

      const cues = cuesRef.current.length > 0
        ? cuesRef.current
        : buildScaledAdhanCues(phaseRef.current, voiceIdRef.current, isFajrRef.current, activeDur);
      if (cues.length === 0) return;

      const nextIdx = options?.isEnded
        ? cues.length - 1
        : findCueIndexAtTime(cues, ct, offsetMsRef.current);

      if (nextIdx !== lastCueIdxRef.current) {
        lastCueIdxRef.current = nextIdx;
        setPhraseIdx(nextIdx);
        if (nextIdx >= 0 && syncTestActiveRef.current) {
          setVisitedCueIndices((prev) => (prev.includes(nextIdx) ? prev : [...prev, nextIdx]));
        }
      }
    },
    [recomputeScaledCues]
  );

  const startRafLoop = useCallback(() => {
    stopRafLoop();
    const tick = () => {
      const audio = audioRef.current;
      if (!audio || audio.paused || audio.ended || !isOpenRef.current) {
        rafIdRef.current = null;
        return;
      }
      syncFromAudioElement(audio);
      rafIdRef.current = window.requestAnimationFrame(tick);
    };
    rafIdRef.current = window.requestAnimationFrame(tick);
  }, [stopRafLoop, syncFromAudioElement]);

  const stopAllAudio = useCallback(() => {
    stopRafLoop();
    duaUsingAudioRef.current = false;
    hasMovedRef.current = false;
    lastCueIdxRef.current = -1;
    lastReportedTimeRef.current = -1;
    if (audioRef.current) {
      audioRef.current.pause();
      try {
        audioRef.current.currentTime = 0;
      } catch {
        // ignore
      }
    }
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // ignore
    }
    setDuaSpeaking(false);
  }, [stopRafLoop]);

  const buildUrlChain = (urls: string[]): string[] => {
    const out: string[] = [];
    for (const u of urls) {
      if (!u) continue;
      if (!out.includes(u)) out.push(u);
      const proxied = toAudioProxyUrl(u);
      if (!out.includes(proxied)) out.push(proxied);
    }
    return out;
  };

  // Forward-declared ref holders for MediaSession handlers
  const playbackActionsRef = useRef<{
    startAdhan: (targetVoiceId: NotificationSettings['adhanVoiceId'], attemptIdx?: number, testMode?: boolean) => void;
    startIqamah: (attemptIdx?: number) => void;
    startDua: (attemptIdx?: number) => void;
  }>({
    startAdhan: () => undefined,
    startIqamah: () => undefined,
    startDua: () => undefined,
  });

  // Keep MediaSession updated so Android/iOS lock screen displays Adhan card & controls
  const updateMediaSession = useCallback((currentPhase: AdhanPhase, playing: boolean) => {
    try {
      if (!('mediaSession' in navigator)) return;
      const chosen = ADHAN_VOICES.find((v) => v.id === voiceIdRef.current) ?? ADHAN_VOICES[0];
      navigator.mediaSession.metadata = new MediaMetadata({
        title:
          currentPhase === 'dua'
            ? 'دعاء ما بعد الأذان'
            : currentPhase === 'iqamah'
            ? 'إقامة الصلاة'
            : labelRef.current,
        artist: `${chosen.title} · يقين / Yaqeen`,
        album: 'أذان الصلاة المرئي والصوتي',
        artwork: [
          { src: '/pwa-192x192.png?v=2', sizes: '192x192', type: 'image/png' },
          { src: '/pwa-512x512.png?v=2', sizes: '512x512', type: 'image/png' },
        ],
      });
      navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
      navigator.mediaSession.setActionHandler('play', () => {
        const audio = audioRef.current;
        if (audio && audio.src && audio.paused && !audio.ended) {
          audio.play().catch(() => {
            if (phaseRef.current === 'adhan') playbackActionsRef.current.startAdhan(voiceIdRef.current);
            else if (phaseRef.current === 'iqamah') playbackActionsRef.current.startIqamah(0);
            else playbackActionsRef.current.startDua(0);
          });
          return;
        }
        if (phaseRef.current === 'adhan') playbackActionsRef.current.startAdhan(voiceIdRef.current);
        else if (phaseRef.current === 'iqamah') playbackActionsRef.current.startIqamah(0);
        else playbackActionsRef.current.startDua(0);
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        stopRafLoop();
        if (audioRef.current) {
          audioRef.current.pause();
        }
        try {
          window.speechSynthesis?.cancel();
        } catch {
          // ignore
        }
        setIsPlaying(false);
        setSyncState('paused');
        try {
          navigator.mediaSession.playbackState = 'paused';
        } catch {
          // ignore
        }
      });
      navigator.mediaSession.setActionHandler('stop', () => {
        stopAllAudio();
        onCloseRef.current();
      });
    } catch {
      // ignore unsupported MediaSession
    }
  }, [stopAllAudio, stopRafLoop]);

  const startDuaSpeechFallback = useCallback(() => {
    duaUsingAudioRef.current = false;
    hasMovedRef.current = true;
    if (mutedRef.current) {
      setDuaSpeaking(false);
      setIsPlaying(false);
      setSyncState('paused');
      return;
    }
    const utter = speakArabicMale(FULL_DUA_TEXT, {
      rate: 0.85,
      pitch: 0.86,
      volume: Math.max(0.1, Math.min(1, volumeRef.current)),
      onStart: () => {
        setDuaSpeaking(true);
        setIsPlaying(true);
        setSyncState('playing');
      },
      onEnd: () => {
        setDuaSpeaking(false);
        setIsPlaying(false);
        setSyncState('ended');
        setProgress(100);
        const lastIdx = POST_ADHAN_DUA_CUES.length - 1;
        lastCueIdxRef.current = lastIdx;
        setPhraseIdx(lastIdx);
      },
      onError: () => {
        setDuaSpeaking(false);
        setIsPlaying(false);
        setSyncState('paused');
      },
      onBoundary: (charIdx) => {
        const ratio = Math.min(1, Math.max(0, charIdx / Math.max(1, FULL_DUA_TEXT.length)));
        setProgress(Math.round(ratio * 100));
        const nextIdx = Math.min(
          POST_ADHAN_DUA_CUES.length - 1,
          Math.floor(ratio * POST_ADHAN_DUA_CUES.length)
        );
        lastCueIdxRef.current = nextIdx;
        setPhraseIdx(nextIdx);
      },
    });
    if (!utter) {
      setDuaSpeaking(false);
    }
  }, []);

  const resetPlaybackCounters = useCallback(() => {
    hasMovedRef.current = false;
    lastCueIdxRef.current = -1;
    lastReportedTimeRef.current = -1;
    durationRef.current = 0;
    setDuration(0);
    setCurrentTime(0);
    setProgress(0);
    setPhraseIdx(-1);
    setSceneIdx(0);
  }, []);

  const startDuaNarration = useCallback(
    (attemptIdx = 0) => {
      stopAllAppAudio('adhan');
      stopAllAudio();
      phaseRef.current = 'dua';
      setPhase('dua');
      setSyncTestActive(false);
      syncTestActiveRef.current = false;
      if (attemptIdx === 0) {
        resetPlaybackCounters();
        recomputeScaledCues(0);
      }
      setAudioErrorMsg(null);
      setIsPlaying(true);
      setSyncState('loading');
      duaAttemptRef.current = attemptIdx;
      updateMediaSession('dua', true);

      const audio = audioRef.current;
      if (!audio || mutedRef.current) {
        setDuaSpeaking(false);
        setIsPlaying(false);
        setSyncState('paused');
        return;
      }

      const duaChain = buildUrlChain([POST_ADHAN_DUA_AUDIO_URL]);
      const playFromSrc = (src: string, isBlob = false) => {
        if (isBlob) {
          revokeActiveBlob();
          activeBlobUrlRef.current = src;
        }
        duaUsingAudioRef.current = true;
        audio.src = src;
        audio.volume = Math.max(0, Math.min(1, volumeRef.current));
        audio.load();
        audio
          .play()
          .then(() => {
            setDuaSpeaking(true);
            setIsPlaying(true);
            setSyncState('playing');
            startRafLoop();
          })
          .catch((err) => {
            if (err?.name === 'AbortError') return;
            if (!isBlob && attemptIdx + 1 < duaChain.length) {
              startDuaNarration(attemptIdx + 1);
            } else {
              startDuaSpeechFallback();
            }
          });
      };

      if (attemptIdx === 0) {
        void getCachedAudioObjectUrl(ADHAN_CACHE_NAME, POST_ADHAN_DUA_AUDIO_URL).then((blobUrl) => {
          if (blobUrl) playFromSrc(blobUrl, true);
          else playFromSrc(duaChain[0]);
        });
      } else {
        const candidate = duaChain[attemptIdx];
        if (candidate) playFromSrc(candidate);
        else startDuaSpeechFallback();
      }
    },
    [
      recomputeScaledCues,
      resetPlaybackCounters,
      revokeActiveBlob,
      startDuaSpeechFallback,
      startRafLoop,
      stopAllAudio,
      updateMediaSession,
    ]
  );

  const startIqamahPlayback = useCallback(
    (attemptIdx = 0) => {
      unlockAudioEngine();
      stopAllAppAudio('adhan');
      stopAllAudio();
      phaseRef.current = 'iqamah';
      setPhase('iqamah');
      setSyncTestActive(false);
      syncTestActiveRef.current = false;
      iqamahAttemptRef.current = attemptIdx;
      if (attemptIdx === 0) {
        resetPlaybackCounters();
        recomputeScaledCues(0);
      }
      setAudioErrorMsg(null);
      setSyncState('loading');
      updateMediaSession('iqamah', true);

      const audio = audioRef.current;
      if (!audio || mutedRef.current) {
        setIsPlaying(false);
        setSyncState('paused');
        return;
      }

      const chain = buildUrlChain([IQAMAH_AUDIO_URL]);
      const playFrom = (src: string, isBlob = false) => {
        if (isBlob) {
          revokeActiveBlob();
          activeBlobUrlRef.current = src;
        }
        audio.src = src;
        audio.volume = Math.max(0, Math.min(1, volumeRef.current));
        audio.load();
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            setAudioErrorMsg(null);
            setSyncState('buffering');
            startRafLoop();
          })
          .catch((err) => {
            if (err?.name === 'AbortError') return;
            if (!isBlob && attemptIdx + 1 < chain.length) {
              startIqamahPlayback(attemptIdx + 1);
            } else {
              setIsPlaying(false);
              setSyncState('paused');
              setAudioErrorMsg('تعذّر تشغيل صوت الإقامة الآن — تأكد من الاتصال بالإنترنت.');
            }
          });
      };

      if (attemptIdx === 0) {
        void getCachedAudioObjectUrl(ADHAN_CACHE_NAME, IQAMAH_AUDIO_URL).then((blobUrl) => {
          if (blobUrl) playFrom(blobUrl, true);
          else playFrom(chain[0]);
        });
      } else if (chain[attemptIdx]) {
        playFrom(chain[attemptIdx]);
      }
    },
    [
      recomputeScaledCues,
      resetPlaybackCounters,
      revokeActiveBlob,
      startRafLoop,
      stopAllAudio,
      updateMediaSession,
    ]
  );

  const startAdhanPlayback = useCallback(
    (
      targetVoiceId: NotificationSettings['adhanVoiceId'],
      attemptIdx = 0,
      testMode = false
    ) => {
      unlockAudioEngine();
      stopAllAppAudio('adhan');
      stopAllAudio();

      const chosen = ADHAN_VOICES.find((v) => v.id === targetVoiceId) ?? ADHAN_VOICES[0];
      const nextIsFajr = Boolean(isFajr || chosen.isFajr);
      phaseRef.current = 'adhan';
      voiceIdRef.current = targetVoiceId;
      isFajrRef.current = nextIsFajr;
      const savedOffset = getSavedAdhanSyncOffset(targetVoiceId);
      offsetMsRef.current = savedOffset;

      setPhase('adhan');
      setActiveVoiceId(targetVoiceId);
      setOffsetMs(savedOffset);

      if (testMode) {
        setShowSyncTools(true);
        setSyncTestActive(true);
        syncTestActiveRef.current = true;
        setVisitedCueIndices([]);
      } else if (attemptIdx === 0) {
        setSyncTestActive(false);
        syncTestActiveRef.current = false;
        setVisitedCueIndices([]);
      }

      if (attemptIdx === 0) {
        resetPlaybackCounters();
        recomputeScaledCues(0);
      }

      setAudioErrorMsg(null);
      setSyncState('loading');
      streamAttemptRef.current = attemptIdx;
      const chain = buildUrlChain([chosen.url, ...(chosen.fallbackUrls ?? [])]);
      adhanChainRef.current = chain;
      const effectiveVol = mutedRef.current ? 0 : volumeRef.current;

      const audio = audioRef.current;
      if (!audio || chain.length === 0) {
        setIsPlaying(false);
        setSyncState('paused');
        setAudioErrorMsg('تعذّر تحميل صوت المؤذن الآن — تأكد من الاتصال بالإنترنت ثم اضغط تشغيل.');
        return;
      }

      const playSrc = (src: string, isBlob = false) => {
        if (isBlob) {
          revokeActiveBlob();
          activeBlobUrlRef.current = src;
        }
        audio.src = src;
        audio.volume = effectiveVol;
        audio.load();
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            setAudioErrorMsg(null);
            // Keep state in 'buffering' until `playing`/`timeupdate` confirms currentTime is advancing
            setSyncState(audio.currentTime > 0.08 ? 'playing' : 'buffering');
            updateMediaSession('adhan', true);
            startRafLoop();
          })
          .catch((err) => {
            if (err?.name === 'AbortError') return;
            if (!isBlob && attemptIdx + 1 < chain.length) {
              startAdhanPlayback(targetVoiceId, attemptIdx + 1, testMode);
            } else {
              setIsPlaying(false);
              setSyncState('paused');
              setAudioErrorMsg(
                'اضغط زر التشغيل بالأسفل لسماع صوت المؤذن الحقيقي ومزامنة النص تلقائياً.'
              );
            }
          });
      };

      if (attemptIdx === 0) {
        void getCachedAudioObjectUrl(ADHAN_CACHE_NAME, chosen.url).then((blobUrl) => {
          if (blobUrl) playSrc(blobUrl, true);
          else playSrc(chain[0]);
        });
      } else {
        const currentUrl = chain[attemptIdx];
        if (!currentUrl) {
          setIsPlaying(false);
          setSyncState('paused');
          setAudioErrorMsg('تعذّر تحميل صوت المؤذن الآن — تأكد من الاتصال بالإنترنت ثم اضغط تشغيل.');
          return;
        }
        playSrc(currentUrl);
      }
    },
    [
      isFajr,
      recomputeScaledCues,
      resetPlaybackCounters,
      revokeActiveBlob,
      startRafLoop,
      stopAllAudio,
      updateMediaSession,
    ]
  );

  // Wire MediaSession ref actions to latest callbacks
  useEffect(() => {
    playbackActionsRef.current = {
      startAdhan: startAdhanPlayback,
      startIqamah: startIqamahPlayback,
      startDua: startDuaNarration,
    };
  }, [startAdhanPlayback, startIqamahPlayback, startDuaNarration]);

  // Attach native <audio> event listeners ONCE per mounted element (zero stale closures!)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !isOpen) return;

    const onLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        recomputeScaledCues(audio.duration);
      }
      if (audio.paused && audio.currentTime <= 0.08 && !hasMovedRef.current) {
        setSyncState((prev) => (prev === 'loading' ? 'ready' : prev));
      }
      syncFromAudioElement(audio);
    };

    const onDurationChange = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        recomputeScaledCues(audio.duration);
        syncFromAudioElement(audio);
      }
    };

    const onTimeUpdate = () => {
      if (!audio.paused && audio.currentTime > 0.08) {
        setSyncState('playing');
      }
      syncFromAudioElement(audio);
    };

    const onSeeking = () => {
      syncFromAudioElement(audio, { isSeeking: true });
    };

    const onSeeked = () => {
      syncFromAudioElement(audio, { isSeeking: true });
    };

    const onPlay = () => {
      setIsPlaying(true);
      setSyncState(audio.currentTime > 0.08 ? 'playing' : 'buffering');
      syncFromAudioElement(audio);
      startRafLoop();
    };

    const onPlaying = () => {
      setIsPlaying(true);
      setAudioErrorMsg(null);
      setSyncState(audio.currentTime > 0.08 ? 'playing' : 'buffering');
      syncFromAudioElement(audio);
      startRafLoop();
    };

    const onWaiting = () => {
      if (!audio.paused) {
        setSyncState('buffering');
      }
    };

    const onPause = () => {
      stopRafLoop();
      if (!audio.ended) {
        setIsPlaying(false);
        setSyncState('paused');
      }
      syncFromAudioElement(audio);
    };

    const onEnded = () => {
      stopRafLoop();
      syncFromAudioElement(audio, { isEnded: true, forceShow: true });
      if (phaseRef.current === 'adhan' && autoPostDuaRef.current && !syncTestActiveRef.current) {
        playbackActionsRef.current.startDua(0);
      } else {
        setIsPlaying(false);
        setDuaSpeaking(false);
        setSyncState('ended');
        setProgress(100);
        const lastIdx = Math.max(0, cuesRef.current.length - 1);
        lastCueIdxRef.current = lastIdx;
        setPhraseIdx(lastIdx);
      }
    };

    const onError = () => {
      stopRafLoop();
      if (!isOpenRef.current) return;
      if (phaseRef.current === 'dua' && duaUsingAudioRef.current) {
        const duaChain = buildUrlChain([POST_ADHAN_DUA_AUDIO_URL]);
        if (duaAttemptRef.current + 1 < duaChain.length) {
          playbackActionsRef.current.startDua(duaAttemptRef.current + 1);
        } else {
          startDuaSpeechFallback();
        }
        return;
      }
      if (phaseRef.current === 'iqamah') {
        const iqChain = buildUrlChain([IQAMAH_AUDIO_URL]);
        if (iqamahAttemptRef.current + 1 < iqChain.length) {
          playbackActionsRef.current.startIqamah(iqamahAttemptRef.current + 1);
        } else {
          setIsPlaying(false);
          setSyncState('paused');
          setAudioErrorMsg('تعذّر تشغيل صوت الإقامة حالياً — تأكد من الاتصال بالإنترنت ثم أعد المحاولة.');
        }
        return;
      }
      if (phaseRef.current === 'adhan') {
        const chain = adhanChainRef.current;
        if (streamAttemptRef.current + 1 < chain.length) {
          playbackActionsRef.current.startAdhan(
            voiceIdRef.current,
            streamAttemptRef.current + 1,
            syncTestActiveRef.current
          );
        } else {
          setIsPlaying(false);
          setSyncState('paused');
          setAudioErrorMsg('تعذّر تحميل صوت المؤذن حالياً — تأكد من الاتصال بالإنترنت ثم أعد المحاولة.');
        }
      }
    };

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('durationchange', onDurationChange);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('seeking', onSeeking);
    audio.addEventListener('seeked', onSeeked);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('stalled', onWaiting);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      stopRafLoop();
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('durationchange', onDurationChange);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('seeking', onSeeking);
      audio.removeEventListener('seeked', onSeeked);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('stalled', onWaiting);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, [isOpen, recomputeScaledCues, startDuaSpeechFallback, startRafLoop, stopRafLoop, syncFromAudioElement]);

  // Check if selected muezzin audio is cached for offline playback
  useEffect(() => {
    let cancelled = false;
    void isAudioCachedOffline(ADHAN_CACHE_NAME, selectedVoice.url).then((ok) => {
      if (!cancelled) setIsVoiceCached(ok);
    });
    return () => {
      cancelled = true;
    };
  }, [selectedVoice.url]);

  // Listen to global audio stop events so no two sources overlap
  useEffect(() => {
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ source?: string }>).detail;
      if (detail?.source === 'adhan') return;
      stopAllAudio();
      setIsPlaying(false);
      setSyncState('paused');
    };
    window.addEventListener(YA_STOP_AUDIO_EVENT, handler);
    return () => window.removeEventListener(YA_STOP_AUDIO_EVENT, handler);
  }, [stopAllAudio]);

  // Start playback whenever opened or initialPhase changes
  useEffect(() => {
    if (!isOpen) {
      stopAllAudio();
      setIsPlaying(false);
      setSyncState('idle');
      if (wakeLockRef.current) {
        wakeLockRef.current.release().catch(() => undefined);
        wakeLockRef.current = null;
      }
      return;
    }

    try {
      const nav = navigator as unknown as {
        wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
      };
      nav.wakeLock
        ?.request('screen')
        .then((sentinel) => {
          wakeLockRef.current = sentinel;
        })
        .catch(() => undefined);
    } catch {
      // ignore
    }

    if (initialPhase === 'dua') {
      startDuaNarration(0);
    } else {
      startAdhanPlayback(voiceId, 0, false);
    }

    return () => {
      stopAllAudio();
      revokeActiveBlob();
      if (wakeLockRef.current) {
        wakeLockRef.current.release().catch(() => undefined);
        wakeLockRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialPhase, label]);

  // Sync live volume slider changes to real audio element
  useEffect(() => {
    const effectiveVol = muted ? 0 : volume;
    if (audioRef.current) audioRef.current.volume = effectiveVol;
  }, [volume, muted]);

  // Rotate cinematic video background scenes smoothly every 6.5s
  useEffect(() => {
    if (!isOpen) return;
    const t = window.setInterval(() => {
      setSceneIdx((i) => (i + 1) % activeScenes.length);
    }, 6500);
    return () => window.clearInterval(t);
  }, [isOpen, activeScenes.length]);

  const handleSaveMuezzinOffline = async () => {
    setCachingVoice(true);
    const [ok] = await Promise.all([
      saveAudioOffline(ADHAN_CACHE_NAME, selectedVoice.url),
      saveAudioOffline(ADHAN_CACHE_NAME, IQAMAH_AUDIO_URL),
      saveAudioOffline(ADHAN_CACHE_NAME, POST_ADHAN_DUA_AUDIO_URL),
    ]);
    setIsVoiceCached(ok);
    setCachingVoice(false);
  };

  const handleAdjustOffset = (deltaMs: number) => {
    const next = clampSyncOffsetMs(offsetMsRef.current + deltaMs);
    offsetMsRef.current = next;
    setOffsetMs(next);
    saveAdhanSyncOffset(activeVoiceId, next);
    if (audioRef.current) {
      syncFromAudioElement(audioRef.current, { isSeeking: hasMovedRef.current });
    }
  };

  const handleResetOffset = () => {
    const def = getDefaultAdhanSyncOffset(activeVoiceId);
    offsetMsRef.current = def;
    setOffsetMs(def);
    saveAdhanSyncOffset(activeVoiceId, def);
    if (audioRef.current) {
      syncFromAudioElement(audioRef.current, { isSeeking: hasMovedRef.current });
    }
  };

  const handleSeek = (targetSec: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(targetSec)) return;
    const clamped = Math.max(0, Math.min(durationRef.current || targetSec, targetSec));
    try {
      audio.currentTime = clamped;
    } catch {
      // ignore if media not yet seekable
    }
    syncFromAudioElement(audio, { isSeeking: true });
  };

  const handleTogglePlayPause = () => {
    if (phase === 'dua' && !duaUsingAudioRef.current) {
      if (isPlaying && duaSpeaking) {
        stopAllAudio();
        setIsPlaying(false);
        setSyncState('paused');
        updateMediaSession('dua', false);
      } else {
        startDuaNarration(0);
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      if (!audio.src) {
        if (phase === 'adhan') startAdhanPlayback(activeVoiceId, 0, syncTestActive);
        else if (phase === 'iqamah') startIqamahPlayback(0);
        else startDuaNarration(0);
        return;
      }
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setSyncState(audio.currentTime > 0.08 ? 'playing' : 'buffering');
          updateMediaSession(phase, true);
          startRafLoop();
        })
        .catch(() => {
          if (phase === 'adhan') startAdhanPlayback(activeVoiceId, 0, syncTestActive);
          else if (phase === 'iqamah') startIqamahPlayback(0);
          else startDuaNarration(0);
        });
    } else {
      audio.pause();
      stopRafLoop();
      setIsPlaying(false);
      setSyncState('paused');
      updateMediaSession(phase, false);
    }
  };

  const handleRunSyncTest = () => {
    if (phase !== 'adhan') {
      startAdhanPlayback(activeVoiceId, 0, true);
      return;
    }
    setShowSyncTools(true);
    setSyncTestActive(true);
    syncTestActiveRef.current = true;
    setVisitedCueIndices([]);
    const audio = audioRef.current;
    if (audio && audio.src && Number.isFinite(audio.duration) && audio.duration > 0) {
      hasMovedRef.current = false;
      lastCueIdxRef.current = -1;
      lastReportedTimeRef.current = -1;
      setPhraseIdx(-1);
      setCurrentTime(0);
      setProgress(0);
      try {
        audio.currentTime = 0;
      } catch {
        // ignore
      }
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setSyncState('buffering');
          updateMediaSession('adhan', true);
          startRafLoop();
        })
        .catch(() => startAdhanPlayback(activeVoiceId, 0, true));
    } else {
      startAdhanPlayback(activeVoiceId, 0, true);
    }
  };

  if (!isOpen) return null;

  const isWaitingForAudioStart =
    !activeCue && !audioErrorMsg && (phase === 'adhan' || phase === 'iqamah');

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="فيديو الأذان ودعاء ما بعد الأذان"
      className="fixed inset-0 z-[110] bg-[#040B09] text-white flex flex-col overflow-hidden select-none"
    >
      {/* Hidden Adhan / Iqamah / Post-Adhan Dua Audio Element */}
      <audio ref={audioRef} preload="metadata" playsInline />

      {/* Cross-fading Cinematic Ken Burns Video Scenes */}
      <div className="absolute inset-0 overflow-hidden">
        {activeScenes.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] animate-adhan-ken-burns ${
              i === sceneIdx ? 'opacity-70' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[#04110C]/80 via-[#04110C]/45 to-[#040B09]/92" />
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#E8C97F] blur-[0.5px] animate-golden-float"
            style={{
              left: p.left,
              bottom: p.bottom,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.dur}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Top Bar */}
      <header className="relative z-10 flex items-center justify-between gap-3 px-4 sm:px-6 pt-5 pb-3">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src="/pwa-192x192.png?v=2"
            alt="يقين / Yaqeen"
            className="w-10 h-10 rounded-xl object-cover ring-1 ring-[#E2C27A]/60 shadow-md shrink-0"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm sm:text-base font-bold text-[#F3D895] truncate">
                {phase === 'dua' ? 'دعاء ما بعد الأذان' : phase === 'iqamah' ? 'إقامة الصلاة' : label}
              </span>
              {audioErrorMsg && (phase === 'adhan' || phase === 'iqamah') && (
                <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-amber-500/25 text-amber-100">
                  <WifiOff className="w-3 h-3" />
                  غير متاح
                </span>
              )}
            </div>
            <p className="text-[11px] sm:text-xs text-white/75 truncate">
              {phase === 'dua'
                ? 'بصوت هادئ وخشوع بعد النداء'
                : phase === 'iqamah'
                ? 'الإقامة الكاملة بصوت حقيقي'
                : selectedVoice.title}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            stopAllAudio();
            onClose();
          }}
          className="w-10 h-10 rounded-full bg-white/12 hover:bg-white/25 backdrop-blur-md flex items-center justify-center border border-white/20 transition-colors shrink-0"
          aria-label="إغلاق فيديو الأذان"
        >
          <X className="w-5 h-5" />
        </button>
      </header>

      {/* Center Video Caption Stage */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center space-y-5 overflow-y-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/35 border border-[#E2C27A]/45 text-[#E8C97F] text-xs font-semibold backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {phase === 'dua'
              ? 'سنة مهجورة عظيمة الأجر'
              : phase === 'iqamah'
              ? 'إقامة الصلاة · استووا واعتدلوا'
              : effectiveIsFajr
              ? 'أذان الفجر · الصلاة خير من النوم'
              : 'نداء الحق · حيّ على الصلاة'}
          </span>
        </div>

        {/* Highlighted Live Caption Line tied directly to audio.currentTime */}
        <div className="max-w-3xl space-y-3 min-h-[112px] flex flex-col items-center justify-center">
          {isWaitingForAudioStart ? (
            <div className="space-y-2 animate-fade-in">
              <p className="text-xl sm:text-2xl font-semibold text-[#FFFBF0]/90">
                {syncState === 'paused' || syncState === 'ready'
                  ? 'اضغط تشغيل لبدء صوت المؤذن والمزامنة'
                  : 'جارٍ تحميل صوت المؤذن ومزامنة النص...'}
              </p>
              <p className="text-xs text-white/65">
                سيظهر نص الأذان تلقائياً فور بدء حركة الصوت الفعلي
              </p>
            </div>
          ) : activeCue ? (
            <>
              <span className="text-[11px] font-semibold text-[#E8C97F]/95 bg-black/35 border border-[#E2C27A]/30 px-2.5 py-0.5 rounded-full">
                {activeCue.shortLabel} · {activeCue.index} / {totalCueCount}
              </span>
              <p
                key={`${phase}-${activeCue.id}`}
                className="font-quran text-3xl sm:text-5xl md:text-[54px] leading-[1.85] text-[#FFFBF0] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] animate-fade-in"
              >
                {activeCue.text}
              </p>
            </>
          ) : (
            <p className="text-lg text-white/75">
              {phase === 'dua' ? 'دعاء ما بعد الأذان' : 'جارٍ الاستعداد...'}
            </p>
          )}

          {phase === 'dua' && (
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl mx-auto">
              {FULL_DUA_TEXT}
            </p>
          )}
          {audioErrorMsg && (phase === 'adhan' || phase === 'iqamah') && (
            <p className="text-xs sm:text-sm text-amber-200 bg-black/45 border border-amber-300/35 rounded-xl px-4 py-2 max-w-md mx-auto">
              {audioErrorMsg}
            </p>
          )}
        </div>

        {/* Interactive Progress Bar + Live Time & Cue Readout */}
        <div className="w-full max-w-md space-y-2.5">
          <div className="relative flex items-center">
            <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden pointer-events-none">
              <div
                className="h-full bg-gradient-to-l from-[#F6DF9F] to-[#1D9E6E] transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={duration > 0 ? duration : 1}
              step={0.1}
              value={duration > 0 ? Math.min(duration, currentTime) : 0}
              disabled={duration <= 0 || (phase === 'dua' && !duaUsingAudioRef.current)}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label="تقديم أو إرجاع موضع الأذان"
              className="absolute inset-0 w-full h-5 -top-1.5 opacity-0 cursor-pointer disabled:cursor-default"
            />
          </div>

          {/* Live currentTime / duration and active cue index */}
          <div
            className="flex items-center justify-between text-[11px] text-white/80 font-mono tabular-nums px-0.5"
            dir="ltr"
          >
            <span>
              {formatPlaybackTime(currentTime)} / {duration > 0 ? formatPlaybackTime(duration) : '--:--'}
            </span>
            <span dir="rtl" className="font-sans text-[11px] text-[#E8C97F]/90">
              {activeCue
                ? `الجملة ${activeCue.index} من ${totalCueCount}`
                : syncState === 'buffering' || syncState === 'loading'
                ? 'انتظار بدء الصوت...'
                : `٠ من ${totalCueCount}`}
              {Math.abs(offsetMs) >= 50 ? ` · إزاحة ${formatOffsetLabel(offsetMs)}` : ''}
            </span>
          </div>

          {/* Step Dots (clickable when duration is known to jump straight to any phrase) */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {scaledCues.map((cue, i) => (
              <button
                key={cue.id}
                type="button"
                disabled={duration <= 0}
                onClick={() => handleSeek(cue.startTime + 0.15)}
                title={`${cue.index}. ${cue.shortLabel} (${formatPlaybackTime(cue.startTime)})`}
                aria-label={`${cue.shortLabel}`}
                className={`h-1.5 rounded-full transition-all disabled:cursor-default ${
                  i === phraseIdx
                    ? 'w-6 bg-[#E8C97F]'
                    : visitedCueIndices.includes(i)
                    ? 'w-2.5 bg-[#66C7A3]'
                    : 'w-1.5 bg-white/30 hover:bg-white/55'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Interactive Controls & Muezzin Switcher */}
      <footer className="relative z-10 px-4 sm:px-6 pb-6 pt-2 space-y-2.5 max-w-3xl w-full mx-auto">
        {/* Quick Sync Calibration & Verification Toolbar */}
        {showSyncTools && (
          <div className="rounded-2xl bg-black/65 backdrop-blur-md border border-[#E2C27A]/35 px-3.5 py-3 space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[#F3D895] font-semibold">
                <Timer className="w-3.5 h-3.5" />
                <span>معايرة مزامنة النص ({selectedVoice.title.replace('أذان ', '')})</span>
              </div>
              <div
                className="flex items-center gap-2 text-[11px] font-mono tabular-nums text-white/80"
                dir="ltr"
              >
                <span>
                  t={currentTime.toFixed(1)}s / {duration > 0 ? `${duration.toFixed(1)}s` : '--'}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-white/10 text-[#F3D895]" dir="rtl">
                  إزاحة: {formatOffsetLabel(offsetMs)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleAdjustOffset(-250)}
                  className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 inline-flex items-center gap-1 text-[11px]"
                  title="تقديم ظهور النص 0.25 ثانية (لتسبيق الكلمات مع المؤذن)"
                >
                  <Minus className="w-3 h-3" />
                  <span>تقديم -0.25ث</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAdjustOffset(250)}
                  className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 inline-flex items-center gap-1 text-[11px]"
                  title="تأخير ظهور النص 0.25 ثانية"
                >
                  <Plus className="w-3 h-3" />
                  <span>تأخير +0.25ث</span>
                </button>
                {offsetMs !== getDefaultAdhanSyncOffset(activeVoiceId) && (
                  <button
                    type="button"
                    onClick={handleResetOffset}
                    className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white/75 text-[11px]"
                  >
                    افتراضي ({formatOffsetLabel(getDefaultAdhanSyncOffset(activeVoiceId))})
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleRunSyncTest}
                className="px-3 py-1.5 rounded-lg bg-[#E2C27A] text-[#111A16] hover:bg-[#f0d89d] font-bold inline-flex items-center gap-1.5 text-[11px]"
              >
                <Play className="w-3 h-3" />
                <span>اختبار مزامنة الأذان</span>
              </button>
            </div>

            {syncTestActive && scaledCues.length > 0 && (
              <div className="space-y-1.5 pt-1 border-t border-white/10">
                <div className="flex items-center justify-between text-[10.5px] text-white/75">
                  <span>تسلسل الجمل الفعلي (اضغط أي جملة للقفز إلى توقيتها):</span>
                  <span className="text-[#66C7A3]">
                    {visitedCueIndices.length} / {scaledCues.length}
                  </span>
                </div>
                <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
                  {scaledCues.map((cue, idx) => {
                    const isCurr = idx === phraseIdx;
                    const seen = visitedCueIndices.includes(idx);
                    return (
                      <button
                        key={cue.id}
                        type="button"
                        disabled={duration <= 0}
                        onClick={() => handleSeek(cue.startTime + 0.15)}
                        className={`shrink-0 px-2 py-1 rounded-lg border text-[10px] transition-colors ${
                          isCurr
                            ? 'bg-[#E2C27A] text-[#101A15] border-[#E2C27A] font-bold'
                            : seen
                            ? 'bg-[#14533C]/70 text-[#D7FFEF] border-[#66C7A3]/45'
                            : 'bg-white/5 text-white/70 border-white/15 hover:bg-white/15'
                        }`}
                      >
                        {cue.index}. {cue.shortLabel}{' '}
                        <span className="opacity-75 font-mono" dir="ltr">
                          ({formatPlaybackTime(cue.startTime)})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Live Muezzin Switcher */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {ADHAN_VOICES.map((v) => {
            const active = v.id === activeVoiceId && phase === 'adhan';
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  onSelectVoice(v.id);
                  startAdhanPlayback(v.id, 0, syncTestActive);
                }}
                className={`shrink-0 px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-medium border backdrop-blur-md transition-all ${
                  active
                    ? 'bg-[#E2C27A] text-[#101A15] border-[#E2C27A] shadow-md'
                    : 'bg-black/40 text-white/90 border-white/20 hover:bg-white/15'
                }`}
              >
                {v.title.replace('أذان ', '')}
              </button>
            );
          })}
        </div>

        {/* Main Playback + Volume + Actions */}
        <div className="rounded-2xl bg-black/50 backdrop-blur-md border border-white/15 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlayPause}
              className="w-11 h-11 rounded-full bg-[#E2C27A] text-[#111A16] flex items-center justify-center hover:bg-[#f0d89d] transition-colors shrink-0"
              aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => startAdhanPlayback(activeVoiceId, 0, false)}
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium inline-flex items-center gap-1.5"
              title="إعادة الأذان"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">الأذان</span>
            </button>

            <button
              type="button"
              onClick={() => startIqamahPlayback(0)}
              className={`px-3 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 border ${
                phase === 'iqamah'
                  ? 'bg-[#14533C] border-[#66C7A3]/50 text-white'
                  : 'bg-white/10 border-transparent hover:bg-white/20 text-white'
              }`}
            >
              <Play className="w-3 h-3" />
              <span>الإقامة</span>
            </button>

            <button
              type="button"
              onClick={() => startDuaNarration(0)}
              className={`px-3 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 border ${
                phase === 'dua'
                  ? 'bg-[#14533C] border-[#66C7A3]/50 text-white'
                  : 'bg-white/10 border-transparent hover:bg-white/20 text-white'
              }`}
            >
              <SkipForward className="w-3.5 h-3.5" />
              <span>دعاء بعد الأذان</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSyncTools((v) => !v)}
              className={`px-3 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 border transition-colors ${
                showSyncTools
                  ? 'bg-[#E2C27A]/25 border-[#E2C27A]/60 text-[#F6DF9F]'
                  : 'bg-white/10 border-white/15 hover:bg-white/20 text-white'
              }`}
              title="معايرة واختبار تزامن النص مع الصوت"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>ضبط التزامن</span>
              {offsetMs !== 0 && (
                <span className="text-[10px] font-mono opacity-90" dir="ltr">
                  ({formatOffsetLabel(offsetMs)})
                </span>
              )}
            </button>

            {phase === 'adhan' && !isAndroidNative() && (
              <button
                type="button"
                onClick={() => void handleSaveMuezzinOffline()}
                disabled={cachingVoice || isVoiceCached}
                className={`px-3 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 border transition-colors ${
                  isVoiceCached
                    ? 'bg-emerald-500/25 border-emerald-400/50 text-emerald-100'
                    : 'bg-white/10 border-white/15 hover:bg-white/20 text-white'
                }`}
                title="حفظ صوت هذا المؤذن ليعمل بدون إنترنت"
              >
                {isVoiceCached ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                <span>{isVoiceCached ? 'محفوظ بدون نت' : cachingVoice ? 'جارٍ الحفظ...' : 'حفظ بدون نت'}</span>
              </button>
            )}

            {phase === 'dua' && (
              <button
                type="button"
                onClick={async () => {
                  const ok = await saveCardAsImage({
                    title: 'دعاء ما بعد الأذان',
                    text: FULL_DUA_TEXT,
                    source: 'رواه البخاري',
                    filename: 'dua-after-adhan',
                  });
                  if (ok) {
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1600);
                  }
                }}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20"
                title="حفظ الدعاء كصورة بشعار يقين"
              >
                {copied ? <Check className="w-4 h-4 text-[#66C7A3]" /> : <Download className="w-4 h-4" />}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="p-1.5 rounded-lg hover:bg-white/15"
              aria-label={muted ? 'إلغاء الكتم' : 'كتم الصوت'}
            >
              {muted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : volume}
              onChange={(e) => {
                const v = Number(e.target.value);
                onChangeVolume(v);
                if (v > 0 && muted) setMuted(false);
              }}
              className="w-24 sm:w-28 accent-[#E2C27A]"
              aria-label="مستوى صوت الأذان"
            />
          </div>
        </div>

        <p className="text-[11px] text-center text-white/65 leading-relaxed">
          عند قفل الهاتف أو إغلاق التطبيق يظهر إشعار الصلاة في الخلفية، وبمجرد الضغط عليه يفتح لك هذا الفيديو فوراً مع المؤذن الذي اخترته.
        </p>
      </footer>
    </div>,
    document.body
  );
}
