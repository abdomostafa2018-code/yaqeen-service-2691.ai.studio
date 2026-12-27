/**
 * Centralized AudioController singleton for Yaqeen / يقين.
 * Ensures only one audio source (Quran reciter, Tawasheeh, live radio, Adhan,
 * spoken reminder, verse video, or ambient sound) can play or buffer at a time.
 * Switching sources immediately aborts in-flight loads, clears pending retry
 * timeouts, cancels speechSynthesis, and invokes registered stop hooks.
 */

export type AudioSourceId =
  | 'global-audio'
  | 'radio'
  | 'tawasheeh'
  | 'adhan'
  | 'speech'
  | 'verse-video'
  | 'rain'
  | string;

export const YA_STOP_AUDIO_EVENT = 'yaqeen-stop-all-audio';

interface RegisteredSource {
  element?: HTMLAudioElement | null;
  onStop?: () => void;
  timeoutId?: number | null;
}

class AudioControllerImpl {
  private sources = new Map<AudioSourceId, RegisteredSource>();
  private activeSource: AudioSourceId | null = null;
  private attemptCounters = new Map<AudioSourceId, number>();

  register(source: AudioSourceId, entry: { element?: HTMLAudioElement | null; onStop?: () => void }): void {
    const prev = this.sources.get(source);
    this.sources.set(source, {
      ...prev,
      ...entry,
    });
  }

  unregister(source: AudioSourceId): void {
    this.clearTimeout(source);
    this.sources.delete(source);
    if (this.activeSource === source) {
      this.activeSource = null;
    }
  }

  setElement(source: AudioSourceId, element: HTMLAudioElement | null): void {
    const prev = this.sources.get(source) ?? {};
    this.sources.set(source, { ...prev, element });
  }

  nextAttempt(source: AudioSourceId): number {
    const next = (this.attemptCounters.get(source) ?? 0) + 1;
    this.attemptCounters.set(source, next);
    return next;
  }

  isCurrentAttempt(source: AudioSourceId, attemptId: number): boolean {
    return (this.attemptCounters.get(source) ?? 0) === attemptId;
  }

  invalidateAttempt(source: AudioSourceId): void {
    this.nextAttempt(source);
  }

  clearTimeout(source: AudioSourceId): void {
    const entry = this.sources.get(source);
    if (entry && entry.timeoutId != null) {
      try {
        window.clearTimeout(entry.timeoutId);
      } catch {
        // ignore
      }
      entry.timeoutId = null;
    }
  }

  setTimeout(source: AudioSourceId, fn: () => void, delayMs: number): number {
    this.clearTimeout(source);
    const id = window.setTimeout(() => {
      const entry = this.sources.get(source);
      if (entry) entry.timeoutId = null;
      fn();
    }, delayMs);
    const prev = this.sources.get(source) ?? {};
    this.sources.set(source, { ...prev, timeoutId: id });
    return id;
  }

  abortElement(element: HTMLAudioElement | null | undefined, source?: AudioSourceId): void {
    if (source) {
      this.clearTimeout(source);
    }
    if (!element) return;
    try {
      element.pause();
      element.removeAttribute('src');
      element.load();
    } catch {
      // ignore media abort errors across WebViews/Safari
    }
  }

  cancelSpeech(): void {
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore
    }
    try {
      if (typeof window !== 'undefined') {
        const win = window as unknown as {
          YaqeenNative?: { stopSpeech?: () => boolean };
        };
        win.YaqeenNative?.stopSpeech?.();
      }
    } catch {
      // ignore
    }
  }

  /**
   * Stops and aborts ALL registered audio sources except `exceptSource`,
   * cancels pending speechSynthesis, and notifies event listeners so decoupled
   * components (e.g., HomeView ambient rain, VerseVideoPlayer, AdhanVideoOverlay)
   * also stop immediately.
   */
  stopAll(exceptSource?: AudioSourceId): void {
    this.activeSource = exceptSource || null;

    for (const [id, entry] of this.sources.entries()) {
      if (id === exceptSource) continue;
      this.invalidateAttempt(id);
      this.clearTimeout(id);
      this.abortElement(entry.element);
      try {
        entry.onStop?.();
      } catch {
        // never let one source's cleanup block others
      }
    }

    this.cancelSpeech();

    try {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent(YA_STOP_AUDIO_EVENT, { detail: { source: exceptSource || '' } })
        );
      }
    } catch {
      // ignore
    }
  }

  /**
   * Prepares a source for fresh playback: stops every other source, aborts
   * any stale load on this source, and returns a new monotonic attempt ID.
   */
  prepare(source: AudioSourceId, element?: HTMLAudioElement | null): number {
    this.stopAll(source);
    if (element !== undefined) {
      this.setElement(source, element);
    }
    const targetEl = element ?? this.sources.get(source)?.element ?? null;
    this.abortElement(targetEl, source);
    return this.nextAttempt(source);
  }

  getActiveSource(): AudioSourceId | null {
    return this.activeSource;
  }
}

export const audioController = new AudioControllerImpl();
