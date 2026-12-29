import { A as isFullTafsirCached, Bn as ArrowRight, C as fetchAndCacheFullQuran, Ct as buildSurahAudioUrl, D as getSurahFromDb, E as fetchSingleSurahFull, Et as toArabicIndic, J as require_jsx_runtime, Ln as BookOpen, Nn as Check, O as getTafsirFromDb, S as JUZ_LIST, Sn as Headphones, T as fetchPageFull, Tn as Download, Tt as resolveRealSurahNumber, U as saveCardAsImage, Un as require_react, Vn as createLucideIcon, Wn as __toESM, Wt as X, b as KhatmahPlannerPanel, dn as Pause, fn as Palette, hn as Minus, in as Search, j as saveTafsirToDb, jn as ChevronLeft, k as isFullQuranCached, ln as Plus, on as Repeat, qt as Volume2, sn as RefreshCw, un as Play, w as fetchAndCacheFullTafsir, wt as normalizeArabic, xt as SURAH_AUDIO_LIST, yt as OFFLINE_SURAHS } from "./index-DE9t2BKo.js";
import { t as ChevronRight } from "./chevron-right-Vq7XZaCW.js";
import { t as Bookmark } from "./bookmark-CIL5rH3p.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BookText = createLucideIcon("book-text", [
	["path", {
		d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
		key: "k3hazp"
	}],
	["path", {
		d: "M8 11h8",
		key: "vwpz6n"
	}],
	["path", {
		d: "M8 7h6",
		key: "1f0q6e"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CalendarCheck = createLucideIcon("calendar-check", [
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2",
		key: "1hopcy"
	}],
	["path", {
		d: "M3 10h18",
		key: "8toen8"
	}],
	["path", {
		d: "m9 16 2 2 4-4",
		key: "19s6y9"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var EyeOff = createLucideIcon("eye-off", [
	["path", {
		d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
		key: "ct8e1f"
	}],
	["path", {
		d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
		key: "151rxh"
	}],
	["path", {
		d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
		key: "13bj9a"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Eye = createLucideIcon("eye", [["path", {
	d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
	key: "1nclc0"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]);
// src/components/MushafAudioView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function MushafAudioView({ reciters, selectedReciter, onSelectReciter, recitersLoading, recitersError, onRefreshReciters, currentTrack, isAudioPlaying, repeatAyah, onToggleRepeatAyah, onPlayTrack, onPlayAyahQueue, onTogglePlay, onOpenCardMaker, initialSurahNumber }) {
	const [subTab, setSubTab] = import_react.useState("mushaf");
	const [mushafView, setMushafView] = import_react.useState(initialSurahNumber ? "reader" : "index");
	const [readingMode, setReadingMode] = import_react.useState("surah");
	const [selectedSurahNum, setSelectedSurahNum] = import_react.useState(initialSurahNumber ?? 1);
	const [currentPage, setCurrentPage] = import_react.useState(1);
	const [pageInput, setPageInput] = import_react.useState("1");
	const [sidebarMode, setSidebarMode] = import_react.useState("surahs");
	const [sidebarSearch, setSidebarSearch] = import_react.useState("");
	const [fontSize, setFontSize] = import_react.useState(30);
	const [paperTheme, setPaperTheme] = import_react.useState("parchment");
	const [copiedId, setCopiedId] = import_react.useState(null);
	const [pendingScrollAyah, setPendingScrollAyah] = import_react.useState(null);
	const [selectedAyahInfo, setSelectedAyahInfo] = import_react.useState(null);
	const [bookmark, setBookmark] = import_react.useState(() => {
		try {
			const raw = localStorage.getItem("yaqeen_mushaf_bookmark");
			return raw ? JSON.parse(raw) : null;
		} catch {
			return null;
		}
	});
	const [hifzMode, setHifzMode] = import_react.useState(false);
	const [revealedAyahKeys, setRevealedAyahKeys] = import_react.useState({});
	const [tafsirOpen, setTafsirOpen] = import_react.useState(false);
	const [tafsirTarget, setTafsirTarget] = import_react.useState(null);
	const [tafsirText, setTafsirText] = import_react.useState(null);
	const [tafsirLoading, setTafsirLoading] = import_react.useState(false);
	const [tafsirError, setTafsirError] = import_react.useState(null);
	const [fullQuranReady, setFullQuranReady] = import_react.useState(false);
	const [downloadingFullQuran, setDownloadingFullQuran] = import_react.useState(false);
	const [fullTafsirReady, setFullTafsirReady] = import_react.useState(false);
	const [downloadingFullTafsir, setDownloadingFullTafsir] = import_react.useState(false);
	const [fullQuranError, setFullQuranError] = import_react.useState(null);
	const [loadedSurah, setLoadedSurah] = import_react.useState(null);
	const [loadingSurah, setLoadingSurah] = import_react.useState(false);
	const [pageGroups, setPageGroups] = import_react.useState([]);
	const [loadingPage, setLoadingPage] = import_react.useState(false);
	const [fetchError, setFetchError] = import_react.useState(null);
	const [surahSearch, setSurahSearch] = import_react.useState("");
	const [reciterSearch, setReciterSearch] = import_react.useState("");
	const [reciterFilter, setReciterFilter] = import_react.useState("all");
	const [visibleRecitersCount, setVisibleRecitersCount] = import_react.useState(24);
	const activeAyahRef = import_react.useRef(null);
	const readerContainerRef = import_react.useRef(null);
	const userScrolledRef = import_react.useRef(false);
	const lastSavedKeyRef = import_react.useRef("");
	import_react.useEffect(() => {
		if (initialSurahNumber) {
			setSelectedSurahNum(initialSurahNumber);
			setReadingMode("surah");
			setSubTab("mushaf");
			setMushafView("reader");
		}
	}, [initialSurahNumber]);
	const persistAutoBookmark = (next) => {
		const payload = {
			...next,
			savedAt: Date.now()
		};
		setBookmark(payload);
		try {
			localStorage.setItem("yaqeen_mushaf_bookmark", JSON.stringify(payload));
		} catch {}
	};
	const handleDownloadFullTafsir = async () => {
		if (downloadingFullTafsir) return;
		setDownloadingFullTafsir(true);
		try {
			if (await fetchAndCacheFullTafsir()) setFullTafsirReady(true);
		} catch {} finally {
			setDownloadingFullTafsir(false);
		}
	};
	const handleDownloadFullQuran = async () => {
		if (downloadingFullQuran) return;
		setDownloadingFullQuran(true);
		setFullQuranError(null);
		try {
			const all = await fetchAndCacheFullQuran();
			setFullQuranReady(true);
			const match = all.find((s) => s.number === selectedSurahNum);
			if (match) setLoadedSurah(match);
		} catch {
			setFullQuranError("تعذّر حفظ المصحف كاملاً الآن (تأكد من الاتصال بالإنترنت ثم حاول مرة أخرى).");
		} finally {
			setDownloadingFullQuran(false);
		}
	};
	import_react.useEffect(() => {
		let active = true;
		Promise.all([isFullQuranCached(), isFullTafsirCached()]).then(([quranReady, tafsirReady]) => {
			if (!active) return;
			if (quranReady) setFullQuranReady(true);
			else handleDownloadFullQuran();
			if (tafsirReady) setFullTafsirReady(true);
			else handleDownloadFullTafsir();
		});
		return () => {
			active = false;
		};
	}, []);
	const ayahSupportedReciters = import_react.useMemo(() => reciters.filter((r) => Boolean(r.everyAyahFolder)), [reciters]);
	const effectiveAyahReciter = import_react.useMemo(() => {
		if (selectedReciter.everyAyahFolder) return selectedReciter;
		return ayahSupportedReciters[0] ?? selectedReciter;
	}, [selectedReciter, ayahSupportedReciters]);
	const offlineMatch = OFFLINE_SURAHS.find((s) => s.number === selectedSurahNum) ?? null;
	import_react.useEffect(() => {
		if (readingMode !== "surah") return;
		let cancelled = false;
		setFetchError(null);
		if (selectedSurahNum > 1e3) {
			setLoadedSurah(offlineMatch);
			setLoadingSurah(false);
			return;
		}
		const load = async () => {
			setLoadingSurah(true);
			const cached = await getSurahFromDb(selectedSurahNum);
			if (cancelled) return;
			if (cached && cached.ayahs.length > 0) {
				setLoadedSurah(cached);
				setLoadingSurah(false);
				return;
			}
			try {
				const legacy = localStorage.getItem(`yaqeen_surah_full_${selectedSurahNum}`);
				if (legacy) {
					const parsed = JSON.parse(legacy);
					if (parsed?.ayahs?.length) {
						setLoadedSurah(parsed);
						setLoadingSurah(false);
						return;
					}
				}
			} catch {}
			if (offlineMatch && !offlineMatch.isPartial) {
				setLoadedSurah(offlineMatch);
				setLoadingSurah(false);
				fetchSingleSurahFull(selectedSurahNum).then((full) => {
					if (!cancelled) setLoadedSurah(full);
				}).catch(() => void 0);
				return;
			}
			setLoadedSurah(null);
			try {
				const full = await fetchSingleSurahFull(selectedSurahNum);
				if (!cancelled) {
					setLoadedSurah(full);
					setFetchError(null);
				}
			} catch {
				if (!cancelled) {
					if (offlineMatch) {
						setLoadedSurah(offlineMatch);
						setFetchError("تعذّر تحميل السورة كاملة الآن — يتم عرض النسخة المحفوظة محلياً مؤقتاً.");
					} else setFetchError("تعذّر تحميل آيات السورة الآن (يحتاج اتصالاً بالإنترنت أول مرة ثم تُحفظ دائماً).");
				}
			} finally {
				if (!cancelled) setLoadingSurah(false);
			}
		};
		load();
		return () => {
			cancelled = true;
		};
	}, [selectedSurahNum, readingMode]);
	import_react.useEffect(() => {
		if (readingMode !== "page") return;
		let cancelled = false;
		setFetchError(null);
		setLoadingPage(true);
		fetchPageFull(currentPage).then((groups) => {
			if (!cancelled) {
				setPageGroups(groups);
				setPageInput(String(currentPage));
			}
		}).catch(() => {
			if (!cancelled) setFetchError("تعذّر تحميل هذه الصفحة الآن (تأكد من الاتصال بالإنترنت أو احفظ المصحف كاملاً).");
		}).finally(() => {
			if (!cancelled) setLoadingPage(false);
		});
		return () => {
			cancelled = true;
		};
	}, [
		currentPage,
		readingMode,
		fullQuranReady
	]);
	const activeSurahMeta = SURAH_AUDIO_LIST.find((s) => s.number === selectedSurahNum);
	const activeSurah = loadedSurah ?? {
		number: selectedSurahNum,
		name: offlineMatch?.name ?? `سورة ${activeSurahMeta?.name ?? ""}`,
		englishName: "",
		revelationType: activeSurahMeta?.revelationType ?? "مكية",
		ayahCount: activeSurahMeta?.ayahCount ?? 0,
		hasBismillah: selectedSurahNum !== 1 && selectedSurahNum !== 9,
		ayahs: []
	};
	import_react.useEffect(() => {
		if (currentTrack?.mode === "ayah" && activeAyahRef.current) activeAyahRef.current.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
	}, [
		currentTrack?.ayahNumber,
		currentTrack?.surahNumber,
		currentTrack?.mode
	]);
	import_react.useEffect(() => {
		if (mushafView !== "reader" || !pendingScrollAyah) return;
		if (readingMode === "surah" && activeSurah.number !== selectedSurahNum) return;
		if (!(readingMode === "surah" ? activeSurah.ayahs.length > 0 : pageGroups.length > 0)) return;
		let attempts = 0;
		let cancelled = false;
		const tryJump = () => {
			if (cancelled) return;
			const el = document.getElementById(`mushaf-ayah-${selectedSurahNum}-${pendingScrollAyah}`);
			if (el) {
				el.scrollIntoView({
					behavior: "auto",
					block: "center"
				});
				setPendingScrollAyah(null);
				return;
			}
			attempts += 1;
			if (attempts < 24) window.setTimeout(tryJump, 120);
			else setPendingScrollAyah(null);
		};
		const timer = window.setTimeout(tryJump, 60);
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
		};
	}, [
		mushafView,
		pendingScrollAyah,
		activeSurah.number,
		activeSurah.ayahs.length,
		pageGroups.length,
		readingMode,
		selectedSurahNum
	]);
	import_react.useEffect(() => {
		if (mushafView !== "reader" || subTab !== "mushaf") return;
		if (readingMode === "page" && pageGroups[0]) {
			const firstGroup = pageGroups[0];
			persistAutoBookmark({
				mode: "page",
				surahNumber: firstGroup.surahNumber,
				surahName: firstGroup.surahName,
				ayahNumber: firstGroup.ayahs[0]?.numberInSurah ?? 1,
				page: currentPage,
				label: `صفحة ${toArabicIndic(currentPage)} · ${firstGroup.surahName}`
			});
		}
	}, [
		currentPage,
		readingMode,
		mushafView,
		subTab
	]);
	import_react.useEffect(() => {
		userScrolledRef.current = false;
	}, [
		selectedSurahNum,
		currentPage,
		readingMode,
		mushafView,
		pendingScrollAyah
	]);
	import_react.useEffect(() => {
		if (mushafView !== "reader" || subTab !== "mushaf" || pendingScrollAyah !== null) return;
		let debounceTimer = null;
		const saveVisibleAyah = () => {
			if (!userScrolledRef.current) return;
			const container = readerContainerRef.current;
			if (!container) return;
			const nodes = container.querySelectorAll("[data-ayah-num]");
			if (!nodes.length) return;
			const targetLine = Math.min(window.innerHeight * .38, 320);
			let bestEl = null;
			let bestDist = Number.POSITIVE_INFINITY;
			for (let i = 0; i < nodes.length; i++) {
				const el = nodes[i];
				const rect = el.getBoundingClientRect();
				if (rect.bottom < 70 || rect.top > window.innerHeight - 60) continue;
				const center = (rect.top + rect.bottom) / 2;
				const dist = Math.abs(center - targetLine);
				if (dist < bestDist) {
					bestDist = dist;
					bestEl = el;
				}
			}
			if (!bestEl) return;
			const sNum = Number(bestEl.dataset.surahNum || 0);
			const aNum = Number(bestEl.dataset.ayahNum || 0);
			const aPage = Number(bestEl.dataset.ayahPage || currentPage);
			const sName = bestEl.dataset.surahName || `سورة ${toArabicIndic(sNum)}`;
			if (!sNum || !aNum) return;
			const dedupeKey = `${readingMode}-${sNum}-${aNum}-${aPage}`;
			if (lastSavedKeyRef.current === dedupeKey) return;
			lastSavedKeyRef.current = dedupeKey;
			persistAutoBookmark({
				mode: readingMode,
				surahNumber: sNum,
				surahName: sName,
				ayahNumber: aNum,
				page: aPage,
				label: readingMode === "page" ? `صفحة ${toArabicIndic(aPage)} · ${sName} · الآية ${toArabicIndic(aNum)}` : `${sName} · الآية ${toArabicIndic(aNum)}`
			});
		};
		const onScroll = () => {
			userScrolledRef.current = true;
			if (debounceTimer) window.clearTimeout(debounceTimer);
			debounceTimer = window.setTimeout(saveVisibleAyah, 350);
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("touchmove", onScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("touchmove", onScroll);
			if (debounceTimer) window.clearTimeout(debounceTimer);
		};
	}, [
		mushafView,
		subTab,
		readingMode,
		selectedSurahNum,
		currentPage,
		pendingScrollAyah,
		activeSurah.ayahs.length,
		pageGroups.length
	]);
	const handleCopyCurrent = async () => {
		const text = (readingMode === "page" ? pageGroups.flatMap((g) => g.ayahs).slice(0, 6) : activeSurah.ayahs.slice(0, 6)).map((a) => `${a.text} ﴿${toArabicIndic(a.numberInSurah)}﴾`).join(" ") || activeSurah.name;
		const title = readingMode === "page" ? `المصحف الشريف · صفحة ${toArabicIndic(currentPage)}` : `سورة ${activeSurah.name}`;
		const source = readingMode === "page" ? pageGroups.map((g) => g.surahName).join(" · ") : `القرآن الكريم · سورة ${activeSurah.name}`;
		if (await saveCardAsImage({
			text,
			source,
			title,
			filename: `yaqeen-mushaf-${readingMode === "page" ? `p${currentPage}` : `s${activeSurah.number}`}.png`
		})) {
			setCopiedId("copy");
			setTimeout(() => setCopiedId(null), 1800);
		}
	};
	const handleAyahClick = (surahNum, surahName, ayahsList, ayahIndex) => {
		const ayah = ayahsList[ayahIndex];
		if (!ayah) return;
		const ayahKey = `${surahNum}-${ayah.numberInSurah}`;
		if (hifzMode) setRevealedAyahKeys((prev) => ({
			...prev,
			[ayahKey]: !prev[ayahKey]
		}));
		const info = {
			surahNumber: resolveRealSurahNumber(surahNum),
			surahName,
			ayahNumber: ayah.numberInSurah,
			ayahText: ayah.text
		};
		setSelectedAyahInfo(info);
		setTafsirTarget(info);
		setTafsirOpen(true);
		persistAutoBookmark({
			mode: readingMode,
			surahNumber: surahNum,
			surahName,
			ayahNumber: ayah.numberInSurah,
			page: ayah.page ?? currentPage,
			label: `${surahName} · الآية ${toArabicIndic(ayah.numberInSurah)}`
		});
		if (currentTrack?.mode === "ayah" && currentTrack.surahNumber === surahNum && currentTrack.ayahNumber === ayah.numberInSurah && currentTrack.reciterId === effectiveAyahReciter.id) {
			onTogglePlay();
			return;
		}
		onPlayAyahQueue(effectiveAyahReciter, surahNum, surahName, ayahsList, ayahIndex);
	};
	const handleSaveBookmark = () => {
		const ayahNumber = selectedAyahInfo?.ayahNumber ?? bookmark?.ayahNumber ?? 1;
		const label = readingMode === "page" ? `صفحة ${toArabicIndic(currentPage)}${pageGroups[0]?.surahName ? ` · ${pageGroups[0].surahName}` : ""}` : `${activeSurah.name} · الآية ${toArabicIndic(ayahNumber)}`;
		persistAutoBookmark({
			mode: readingMode,
			surahNumber: activeSurah.number,
			surahName: activeSurah.name,
			ayahNumber,
			page: currentPage,
			label
		});
		setCopiedId("bookmark");
		setTimeout(() => setCopiedId(null), 1600);
	};
	import_react.useEffect(() => {
		if (!tafsirOpen || !tafsirTarget) return;
		let cancelled = false;
		const { surahNumber, ayahNumber } = tafsirTarget;
		const cacheKey = `yaqeen_tafsir_${surahNumber}_${ayahNumber}`;
		setTafsirError(null);
		const loadTafsir = async () => {
			const dbText = await getTafsirFromDb(surahNumber, ayahNumber);
			if (cancelled) return;
			if (dbText) {
				setTafsirText(dbText);
				setTafsirLoading(false);
				return;
			}
			try {
				const cached = localStorage.getItem(cacheKey);
				if (cached) {
					setTafsirText(cached);
					setTafsirLoading(false);
					saveTafsirToDb(surahNumber, ayahNumber, cached);
					return;
				}
			} catch {}
			setTafsirLoading(true);
			setTafsirText(null);
			try {
				const res = await fetch(`https://api.alquran.cloud/v1/ayah/${surahNumber}:${ayahNumber}/ar.muyassar`);
				if (!res.ok) throw new Error("network");
				const json = await res.json();
				if (cancelled) return;
				const txt = json?.data?.text;
				if (txt) {
					setTafsirText(txt);
					saveTafsirToDb(surahNumber, ayahNumber, txt);
					try {
						localStorage.setItem(cacheKey, txt);
					} catch {}
				} else setTafsirError("تعذّر جلب تفسير هذه الآية حالياً.");
			} catch {
				if (!cancelled) setTafsirError("تعذّر تحميل التفسير الميسّر الآن. اتصل بالإنترنت مرة واحدة لحفظ المصحف والتفسير كاملاً على جهازك.");
			} finally {
				if (!cancelled) setTafsirLoading(false);
			}
		};
		loadTafsir();
		return () => {
			cancelled = true;
		};
	}, [tafsirOpen, tafsirTarget]);
	const handleOpenTafsir = () => {
		if (tafsirOpen) {
			setTafsirOpen(false);
			return;
		}
		const activeMatch = currentTrack?.mode === "ayah" && currentTrack.ayahNumber ? currentTrack : null;
		if (activeMatch) setTafsirTarget({
			surahNumber: resolveRealSurahNumber(activeMatch.surahNumber),
			surahName: activeMatch.surahName,
			ayahNumber: activeMatch.ayahNumber,
			ayahText: activeMatch.ayahText ?? ""
		});
		else if (readingMode === "page" && pageGroups[0]?.ayahs[0]) {
			const g = pageGroups[0];
			setTafsirTarget({
				surahNumber: resolveRealSurahNumber(g.surahNumber),
				surahName: g.surahName,
				ayahNumber: g.ayahs[0].numberInSurah,
				ayahText: g.ayahs[0].text
			});
		} else if (activeSurah.ayahs[0]) setTafsirTarget({
			surahNumber: resolveRealSurahNumber(activeSurah.number),
			surahName: activeSurah.name,
			ayahNumber: activeSurah.ayahs[0].numberInSurah,
			ayahText: activeSurah.ayahs[0].text
		});
		setTafsirOpen(true);
	};
	const handlePlayAllButton = () => {
		if (readingMode === "page") {
			const firstGroup = pageGroups[0];
			if (!firstGroup || !firstGroup.ayahs.length) return;
			handleAyahClick(firstGroup.surahNumber, firstGroup.surahName, firstGroup.ayahs, 0);
			return;
		}
		if (!activeSurah.ayahs.length) return;
		if (currentTrack?.mode === "ayah" && currentTrack.surahNumber === activeSurah.number && currentTrack.reciterId === effectiveAyahReciter.id) {
			onTogglePlay();
			return;
		}
		onPlayAyahQueue(effectiveAyahReciter, activeSurah.number, activeSurah.name, activeSurah.ayahs, 0);
	};
	const isThisSurahPlayingAyahs = currentTrack?.mode === "ayah" && isAudioPlaying && (readingMode === "surah" ? currentTrack.surahNumber === activeSurah.number : pageGroups.some((g) => g.surahNumber === currentTrack.surahNumber));
	const isThisSurahPlayingFull = currentTrack?.mode !== "ayah" && currentTrack?.realSurahNumber === resolveRealSurahNumber(activeSurah.number) && currentTrack?.reciterId === selectedReciter.id && isAudioPlaying;
	const currentPageJuz = pageGroups[0]?.ayahs[0]?.juz;
	const paperStyles = {
		parchment: "bg-[#FBF6EA] text-[#1E1A12] border-[#C9B382]/55 dark:bg-[#191711] dark:text-[#F2EAD8] dark:border-[#9A7B3E]/40",
		ivory: "bg-white text-[#141715] border-[#181A18]/12 dark:bg-[#121A17] dark:text-[#F1EFEA] dark:border-white/12",
		night: "bg-[#0D1613] text-[#F1EDE2] border-[#34A87E]/25"
	};
	const normSidebarQuery = normalizeArabic(sidebarSearch);
	const filteredAllSidebarSurahs = SURAH_AUDIO_LIST.filter((s) => {
		if (!normSidebarQuery) return true;
		return normalizeArabic(s.name).includes(normSidebarQuery) || String(s.number) === sidebarSearch.trim();
	});
	const filteredOfflineShortcuts = OFFLINE_SURAHS.filter((s) => normSidebarQuery ? normalizeArabic(s.name).includes(normSidebarQuery) : true);
	const filteredJuz = JUZ_LIST.filter((j) => normSidebarQuery ? normalizeArabic(j.name).includes(normSidebarQuery) || String(j.number) === sidebarSearch.trim() : true);
	const normReciterQuery = normalizeArabic(reciterSearch);
	const filteredReciters = import_react.useMemo(() => {
		return reciters.filter((r) => {
			if (reciterFilter === "ayah" && !r.everyAyahFolder) return false;
			if (reciterFilter === "mujawwad" && !r.style.includes("مجوّد") && !r.style.includes("مجود") && !r.style.includes("معلّم") && !r.style.includes("معلم") && !r.name.includes("مجوّد") && !r.name.includes("معلّم")) return false;
			if (reciterFilter === "murattal" && (r.style.includes("مجوّد") || r.style.includes("مجود") || r.style.includes("معلّم") || r.style.includes("معلم"))) return false;
			if (!normReciterQuery) return true;
			return normalizeArabic(r.name).includes(normReciterQuery) || normalizeArabic(r.style).includes(normReciterQuery) || normalizeArabic(r.country).includes(normReciterQuery);
		});
	}, [
		reciters,
		reciterFilter,
		normReciterQuery
	]);
	import_react.useEffect(() => {
		setVisibleRecitersCount(24);
	}, [reciterSearch, reciterFilter]);
	const displayedReciters = normReciterQuery ? filteredReciters : filteredReciters.slice(0, visibleRecitersCount);
	const availableSurahSet = import_react.useMemo(() => {
		if (!selectedReciter.surahList?.length) return null;
		return new Set(selectedReciter.surahList);
	}, [selectedReciter]);
	const normAudioSurahQuery = normalizeArabic(surahSearch);
	const filteredAudioSurahs = SURAH_AUDIO_LIST.filter((s) => {
		if (availableSurahSet && !availableSurahSet.has(s.number)) return false;
		if (!normAudioSurahQuery) return true;
		return normalizeArabic(s.name).includes(normAudioSurahQuery) || String(s.number) === surahSearch.trim();
	});
	const handleJumpToPage = () => {
		const n = Number(pageInput);
		if (Number.isFinite(n) && n >= 1 && n <= 604) {
			setCurrentPage(Math.floor(n));
			setReadingMode("page");
			setMushafView("reader");
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		}
	};
	const openSurahInReader = (surahNum, resumeAyah) => {
		const savedMatch = resumeAyah ?? (bookmark?.surahNumber === surahNum && bookmark.ayahNumber && bookmark.ayahNumber > 1 ? bookmark.ayahNumber : void 0);
		setSelectedSurahNum(surahNum);
		setReadingMode("surah");
		setMushafView("reader");
		setTafsirOpen(false);
		const meta = SURAH_AUDIO_LIST.find((s) => s.number === surahNum);
		persistAutoBookmark({
			mode: "surah",
			surahNumber: surahNum,
			surahName: meta ? `سورة ${meta.name}` : void 0,
			ayahNumber: savedMatch ?? 1,
			page: currentPage,
			label: `${meta ? `سورة ${meta.name}` : `سورة ${toArabicIndic(surahNum)}`} · الآية ${toArabicIndic(savedMatch ?? 1)}`
		});
		if (savedMatch && savedMatch > 1) setPendingScrollAyah(savedMatch);
		else window.scrollTo({
			top: 0,
			behavior: "auto"
		});
	};
	const openPageInReader = (pageNum) => {
		setCurrentPage(Math.max(1, Math.min(604, pageNum)));
		setReadingMode("page");
		setMushafView("reader");
		setTafsirOpen(false);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#181A18]/10 dark:border-white/10",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
					children: "المصحف الشريف الكامل والصوتيات"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
					children: "١١٤ سورة كاملة · ٣٠ جزءاً · ٦٠٤ صفحات بالرسم العثماني، مع تلاوة صوتية لكل آية وجميع القراء."
				})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "inline-flex items-center p-1 rounded-xl bg-[#EDE9E0] dark:bg-white/10 self-start sm:self-auto flex-wrap",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setSubTab("mushaf"),
							className: `inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${subTab === "mushaf" ? "bg-white dark:bg-[#192420] text-[#14533C] dark:text-[#66C7A3] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3] hover:text-[#181A18] dark:hover:text-white"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "المصحف الكامل" })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setSubTab("khatmah"),
							className: `inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${subTab === "khatmah" ? "bg-white dark:bg-[#192420] text-[#14533C] dark:text-[#66C7A3] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3] hover:text-[#181A18] dark:hover:text-white"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(CalendarCheck, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "خطة الختمة" })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setSubTab("audio"),
							className: `inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${subTab === "audio" ? "bg-white dark:bg-[#192420] text-[#14533C] dark:text-[#66C7A3] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3] hover:text-[#181A18] dark:hover:text-white"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Headphones, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
								"القراء (",
								toArabicIndic(reciters.length),
								")"
							] })]
						})
					]
				})]
			}),
			subTab === "mushaf" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#14533C]/6 dark:bg-[#192923] border border-[#14533C]/15 dark:border-[#5DC69F]/20 px-4 py-2.5 text-xs",
				children: [fullQuranReady && fullTafsirReady ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2 text-[#14533C] dark:text-[#66C7A3] font-medium",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "المصحف كاملاً + التفسير الميسّر محفوظان على جهازك بدون إنترنت (١١٤ سورة · ٦٠٤ صفحة)" })]
				}) : downloadingFullQuran || downloadingFullTafsir ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2 text-[#14533C] dark:text-[#66C7A3] font-medium",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: "w-4 h-4 animate-spin shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: downloadingFullQuran ? "جارٍ حفظ المصحف كاملاً (١١٤ سورة · ٦٢٣٦ آية) للعمل دون نت..." : "المصحف جاهز بدون نت · جارٍ حفظ التفسير الميسّر كاملاً..." })]
				}) : fullQuranReady && !fullTafsirReady ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2 text-[#14533C] dark:text-[#66C7A3] font-medium",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "المصحف محفوظ بدون نت · يمكنك حفظ التفسير الميسّر كاملاً للاستخدام دون إنترنت" })]
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex items-center gap-2 text-[#575A55] dark:text-[#B4B9B3]",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: fullQuranError ?? "يمكنك حفظ المصحف والتفسير كاملاً على جهازك لقراءتهما في أي وقت بدون إنترنت." })
				}), (!fullQuranReady || !fullTafsirReady) && !downloadingFullQuran && !downloadingFullTafsir && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => {
						if (!fullQuranReady) handleDownloadFullQuran();
						if (!fullTafsirReady) handleDownloadFullTafsir();
					},
					className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14533C] text-white font-medium hover:bg-[#0f422f] transition-colors shrink-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: fullQuranReady ? "حفظ التفسير كاملاً" : "حفظ المصحف والتفسير" })]
				})]
			}),
			subTab === "mushaf" && bookmark && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/40 px-4 py-2.5 text-xs",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "inline-flex items-center gap-2 text-[#575346] dark:text-[#DED4BE]",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(Bookmark, { className: "w-3.5 h-3.5 text-[#9A7B3E] dark:text-[#E2C27A]" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تم الحفظ التلقائي لآخر موضع:" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
							className: "font-semibold text-[#181A18] dark:text-[#F5EFE0]",
							children: bookmark.label
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => {
						if (bookmark.mode === "page") {
							openPageInReader(bookmark.page);
							if (bookmark.ayahNumber && bookmark.ayahNumber > 1) setPendingScrollAyah(bookmark.ayahNumber);
						} else openSurahInReader(bookmark.surahNumber, bookmark.ayahNumber);
					},
					className: "font-semibold text-[#14533C] dark:text-[#66C7A3] hover:underline",
					children: "متابعة القراءة من حيث توقفت ←"
				})]
			}),
			subTab === "khatmah" ? /* @__PURE__ */ import_jsx_runtime.jsx(KhatmahPlannerPanel, { onJumpToPage: (page) => {
				setSubTab("mushaf");
				openPageInReader(page);
			} }) : subTab === "mushaf" ? mushafView === "index" ? /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 sm:p-7 space-y-5 animate-fade-in",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-lg sm:text-xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
							children: "فهرس المصحف الشريف"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5",
							children: "اختر أي سورة أو جزء أو صفحة لفتحها في صفحة قراءة مستقلة وهادئة."
						})] }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#F4F1EA] dark:bg-white/5 text-xs font-medium shrink-0",
							children: [
								{
									id: "surahs",
									label: "السور"
								},
								{
									id: "juz",
									label: "الأجزاء"
								},
								{
									id: "pages",
									label: "الصفحات"
								},
								{
									id: "shortcuts",
									label: "مختارات"
								}
							].map((tab) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setSidebarMode(tab.id),
								className: `px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${sidebarMode === tab.id ? "bg-white dark:bg-[#192420] text-[#14533C] dark:text-[#66C7A3] shadow-sm" : "text-[#5E625D] dark:text-[#A5AEA8]"}`,
								children: tab.label
							}, tab.id))
						})]
					}),
					sidebarMode !== "pages" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative max-w-md",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-[#8E928C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "search",
							value: sidebarSearch,
							onChange: (e) => setSidebarSearch(e.target.value),
							placeholder: sidebarMode === "juz" ? "ابحث عن رقم أو اسم الجزء..." : "ابحث باسم أو رقم السورة...",
							className: "w-full pr-9 pl-3 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0C1311] border border-[#181A18]/10 dark:border-white/10 text-sm"
						})]
					}),
					sidebarMode === "pages" ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "max-w-sm",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								htmlFor: "mushaf-page-jump",
								className: "block text-xs font-medium text-[#5E625D] dark:text-[#A5AEA8] mb-1.5",
								children: "الانتقال السريع إلى أي صفحة (١ – ٦٠٤)"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									id: "mushaf-page-jump",
									type: "number",
									min: 1,
									max: 604,
									value: pageInput,
									onChange: (e) => setPageInput(e.target.value),
									onKeyDown: (e) => {
										if (e.key === "Enter") handleJumpToPage();
									},
									className: "flex-1 px-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0C1311] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: handleJumpToPage,
									className: "px-4 py-2 rounded-lg bg-[#14533C] text-white text-xs font-medium hover:bg-[#0f422f]",
									children: "فتح الصفحة"
								})]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-2",
							children: Array.from({ length: 604 }, (_, i) => i + 1).map((p) => {
								const active = bookmark?.mode === "page" && bookmark.page === p;
								return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => openPageInReader(p),
									className: `py-2.5 rounded-lg text-xs font-medium tabular-nums transition-colors ${active ? "bg-[#14533C] text-white" : "bg-[#F8F6F1] dark:bg-white/5 hover:bg-[#14533C]/12 text-[#181A18] dark:text-[#E7E4DE]"}`,
									children: toArabicIndic(p)
								}, p);
							})
						})]
					}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5",
						children: [
							sidebarMode === "surahs" && filteredAllSidebarSurahs.map((s) => {
								const isSaved = bookmark?.surahNumber === s.number && bookmark.mode === "surah";
								return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => openSurahInReader(s.number, isSaved ? bookmark?.ayahNumber : void 0),
									className: `w-full text-right flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border transition-colors ${isSaved ? "bg-[#14533C]/8 border-[#14533C]/40 dark:bg-[#1E5C46]/35 dark:border-[#5DC69F]/40" : "bg-[#F8F6F1]/70 dark:bg-[#0D1412]/70 border-[#181A18]/8 dark:border-white/8 hover:border-[#14533C]/45 hover:bg-[#F4F1EA] dark:hover:bg-white/5"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "w-8 h-8 rounded-lg text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums bg-[#14533C]/10 text-[#14533C] dark:bg-[#5DC69F]/15 dark:text-[#66C7A3]",
											children: toArabicIndic(s.number)
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "block text-sm font-semibold truncate text-[#181A18] dark:text-[#F2EFE9]",
												children: ["سورة ", s.name]
											}), isSaved && bookmark?.ayahNumber ? /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "block text-[11px] text-[#9A7B3E] dark:text-[#E2C27A]",
												children: ["متابعة من الآية ", toArabicIndic(bookmark.ayahNumber)]
											}) : null]
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-xs shrink-0 text-[#6B6E68] dark:text-[#9CA5A0]",
										children: [
											s.revelationType,
											" · ",
											toArabicIndic(s.ayahCount)
										]
									})]
								}, s.number);
							}),
							sidebarMode === "juz" && filteredJuz.map((j) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => openPageInReader(j.startPage),
								className: "w-full text-right flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border bg-[#F8F6F1]/70 dark:bg-[#0D1412]/70 border-[#181A18]/8 dark:border-white/8 hover:border-[#9A7B3E]/55 hover:bg-[#FBF6EA] dark:hover:bg-white/5 transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "w-8 h-8 rounded-lg text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums bg-[#9A7B3E]/15 text-[#9A7B3E] dark:text-[#E2C27A]",
										children: toArabicIndic(j.number)
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-sm font-semibold truncate text-[#181A18] dark:text-[#F2EFE9]",
										children: j.name
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-xs shrink-0 text-[#6B6E68] dark:text-[#9CA5A0]",
									children: ["ص ", toArabicIndic(j.startPage)]
								})]
							}, j.number)),
							sidebarMode === "shortcuts" && filteredOfflineShortcuts.map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => openSurahInReader(s.number),
								className: "w-full text-right flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border bg-[#F8F6F1]/70 dark:bg-[#0D1412]/70 border-[#181A18]/8 dark:border-white/8 hover:border-[#14533C]/45 transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "w-8 h-8 rounded-lg text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums bg-[#14533C]/10 text-[#14533C] dark:bg-[#5DC69F]/15 dark:text-[#66C7A3]",
										children: s.number > 1e3 ? "آية" : toArabicIndic(s.number)
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-sm font-semibold truncate text-[#181A18] dark:text-[#F2EFE9]",
										children: s.name.replace(" (العشر الأوائل)", "")
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs shrink-0 text-[#6B6E68] dark:text-[#9CA5A0]",
									children: s.revelationType
								})]
							}, s.number))
						]
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4 animate-fade-in",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								setMushafView("index");
								window.scrollTo({
									top: 0,
									behavior: "smooth"
								});
							},
							className: "inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-xs sm:text-sm font-medium text-[#14533C] dark:text-[#66C7A3] hover:bg-[#14533C] hover:text-white transition-colors",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "العودة إلى فهرس المصحف" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
							children: "اضغط على أي آية لقراءة التفسير الميسّر والاستماع لها وحفظ موضعك تلقائياً."
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex-1 min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								htmlFor: "mushaf-reciter-select",
								className: "block text-[11px] font-medium text-[#6B6E68] dark:text-[#9CA5A0] mb-1",
								children: "صوت القارئ لتلاوة الآيات (آية بآية)"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("select", {
									id: "mushaf-reciter-select",
									value: effectiveAyahReciter.id,
									onChange: (e) => {
										const found = ayahSupportedReciters.find((r) => r.id === e.target.value);
										if (found) onSelectReciter(found);
									},
									className: "flex-1 min-w-0 px-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0C1311] border border-[#181A18]/12 dark:border-white/12 text-sm font-medium",
									children: ayahSupportedReciters.map((r) => /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
										value: r.id,
										children: [
											r.name,
											" — ",
											r.style
										]
									}, r.id))
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setSubTab("audio"),
									className: "text-xs font-medium text-[#14533C] dark:text-[#66C7A3] hover:underline whitespace-nowrap shrink-0 px-2",
									children: [
										"كل القراء (",
										toArabicIndic(reciters.length),
										")"
									]
								})]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2 shrink-0 flex-wrap",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								disabled: readingMode === "surah" ? !activeSurah.ayahs.length : pageGroups.length === 0,
								onClick: handlePlayAllButton,
								className: "inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2.5 rounded-lg bg-[#14533C] text-white hover:bg-[#0f422f] transition-colors whitespace-nowrap disabled:opacity-50",
								children: isThisSurahPlayingAyahs ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إيقاف التلاوة" })] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تشغيل الآيات" })] })
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: onToggleRepeatAyah,
								className: `inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2.5 rounded-lg border transition-colors whitespace-nowrap ${repeatAyah ? "bg-[#9A7B3E] text-white border-[#9A7B3E]" : "border-[#181A18]/12 dark:border-white/12 text-[#575A55] dark:text-[#B4B9B3] hover:bg-[#F4F1EA] dark:hover:bg-white/5"}`,
								title: "تكرار الآية الحالية للحفظ",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Repeat, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تكرار" })]
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 px-4 py-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "inline-flex items-center p-0.5 rounded-lg bg-[#F4F1EA] dark:bg-white/5 text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => setReadingMode("surah"),
									className: `px-3 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap ${readingMode === "surah" ? "bg-white dark:bg-[#192420] text-[#14533C] dark:text-[#66C7A3] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3]"}`,
									children: "بالسورة"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => {
										const startPage = activeSurah.ayahs[0]?.page;
										if (readingMode !== "page" && startPage && startPage >= 1 && startPage <= 604) setCurrentPage(startPage);
										setReadingMode("page");
									},
									className: `px-3 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap ${readingMode === "page" ? "bg-white dark:bg-[#192420] text-[#14533C] dark:text-[#66C7A3] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3]"}`,
									children: "بالصفحة (٦٠٤)"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setFontSize((f) => Math.max(20, f - 2)),
										className: "w-8 h-8 rounded-lg border border-[#181A18]/12 dark:border-white/12 flex items-center justify-center hover:bg-[#F4F1EA] dark:hover:bg-white/5",
										"aria-label": "تصغير الخط",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Minus, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-xs font-medium text-[#5E625D] dark:text-[#A5AEA8] w-11 text-center tabular-nums",
										children: [fontSize, "px"]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setFontSize((f) => Math.min(46, f + 2)),
										className: "w-8 h-8 rounded-lg border border-[#181A18]/12 dark:border-white/12 flex items-center justify-center hover:bg-[#F4F1EA] dark:hover:bg-white/5",
										"aria-label": "تكبير الخط",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-3.5 h-3.5" })
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex items-center gap-1",
								children: [
									{
										id: "parchment",
										label: "ورقي"
									},
									{
										id: "ivory",
										label: "أبيض"
									},
									{
										id: "night",
										label: "ليلي"
									}
								].map((t) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => setPaperTheme(t.id),
									className: `text-xs px-2.5 py-1.5 rounded-lg border transition-colors whitespace-nowrap ${paperTheme === t.id ? "bg-[#14533C] text-white border-[#14533C]" : "border-[#181A18]/12 dark:border-white/12 text-[#575A55] dark:text-[#B4B9B3] hover:bg-[#F4F1EA] dark:hover:bg-white/5"}`,
									children: t.label
								}, t.id))
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-1.5",
								children: [
									readingMode === "surah" && activeSurah.number <= 114 && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => {
											if (currentTrack?.mode !== "ayah" && currentTrack?.realSurahNumber === resolveRealSurahNumber(activeSurah.number) && currentTrack?.reciterId === selectedReciter.id) onTogglePlay();
											else onPlayTrack(selectedReciter, activeSurah.number, activeSurah.name);
										},
										className: "inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-[#181A18]/12 dark:border-white/12 hover:bg-[#F4F1EA] dark:hover:bg-white/5 whitespace-nowrap",
										children: [isThisSurahPlayingFull ? /* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "السورة كاملة" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: handleSaveBookmark,
										className: "inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#181A18]/12 dark:border-white/12 hover:bg-[#F4F1EA] dark:hover:bg-white/5 whitespace-nowrap",
										title: "حفظ الموضع الحالي للعودة إليه لاحقاً",
										children: [copiedId === "bookmark" ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-[#14533C]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Bookmark, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copiedId === "bookmark" ? "حُفظ" : "علامة" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => {
											setHifzMode((v) => !v);
											setRevealedAyahKeys({});
										},
										className: `inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-colors whitespace-nowrap ${hifzMode ? "bg-[#9A7B3E] text-white border-[#9A7B3E]" : "border-[#181A18]/12 dark:border-white/12 hover:bg-[#F4F1EA] dark:hover:bg-white/5"}`,
										title: "إخفاء الآيات لاختبار الحفظ (اضغط على الآية لإظهارها)",
										children: [hifzMode ? /* @__PURE__ */ import_jsx_runtime.jsx(Eye, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(EyeOff, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "وضع الحفظ" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: handleOpenTafsir,
										className: `inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-colors whitespace-nowrap ${tafsirOpen ? "bg-[#14533C] text-white border-[#14533C]" : "border-[#181A18]/12 dark:border-white/12 hover:bg-[#F4F1EA] dark:hover:bg-white/5"}`,
										title: "عرض التفسير الميسّر للآية",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookText, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "التفسير" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => void handleCopyCurrent(),
										className: "inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-[#181A18]/12 dark:border-white/12 hover:bg-[#F4F1EA] dark:hover:bg-white/5 whitespace-nowrap",
										children: [copiedId === "copy" ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copiedId === "copy" ? "حُفظت" : "حفظ كصورة" })]
									})
								]
							})
						]
					}),
					hifzMode && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 px-4 py-2 text-xs text-[#6B5A32] dark:text-[#E2C27A] flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "وضع الحفظ مفعّل: تم إخفاء نص الآيات مؤقتاً — اضغط على أي آية لإظهارها والاستماع لها." }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setRevealedAyahKeys({}),
							className: "underline font-medium shrink-0",
							children: "إخفاء الكل"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("article", {
						ref: readerContainerRef,
						className: `rounded-2xl border p-2.5 sm:p-9 transition-colors overflow-hidden ${paperStyles[paperTheme]}`,
						children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "rounded-xl border border-[#9A7B3E]/35 p-3 sm:p-8 md:p-10",
							children: readingMode === "page" ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-3 mb-6 pb-4 border-b border-[#9A7B3E]/35 text-xs opacity-80",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: currentPageJuz ? `الجزء ${toArabicIndic(currentPageJuz)}` : "المصحف الشريف" }),
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "font-semibold text-sm",
											children: [
												"صفحة ",
												toArabicIndic(currentPage),
												" من ",
												toArabicIndic(604)
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: pageGroups[0]?.surahName ?? "" })
									]
								}),
								loadingPage ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "py-20 text-center text-sm opacity-75",
									children: [
										"جارٍ تحميل الصفحة ",
										toArabicIndic(currentPage),
										"..."
									]
								}) : pageGroups.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "py-16 text-center text-sm opacity-80",
									children: fetchError ?? "تعذّر تحميل هذه الصفحة الآن."
								}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "space-y-8",
									children: pageGroups.map((group) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [group.ayahs[0]?.numberInSurah === 1 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "text-center mb-5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "w-full max-w-md mx-auto flex items-center justify-center gap-4",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "flex-1 h-px bg-gradient-to-l from-[#9A7B3E]/60 to-transparent" }),
												/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
													className: "font-editorial text-2xl font-bold",
													children: group.surahName
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "flex-1 h-px bg-gradient-to-r from-[#9A7B3E]/60 to-transparent" })
											]
										}), group.hasBismillah && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "font-quran mt-4 opacity-95",
											style: { fontSize: `${Math.round(fontSize * .94)}px` },
											children: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "font-quran text-center sm:text-justify sm:[text-align-last:center] select-text",
										style: { fontSize: `${fontSize}px` },
										dir: "rtl",
										children: group.ayahs.map((ayah, idx) => {
											const realGroupSurah = resolveRealSurahNumber(group.surahNumber);
											const isActiveAyah = currentTrack?.mode === "ayah" && currentTrack.surahNumber === group.surahNumber && currentTrack.ayahNumber === ayah.numberInSurah;
											const isTafsirHere = tafsirOpen && tafsirTarget?.surahNumber === realGroupSurah && tafsirTarget?.ayahNumber === ayah.numberInSurah;
											return /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "contents",
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
													id: `mushaf-ayah-${group.surahNumber}-${ayah.numberInSurah}`,
													"data-surah-num": group.surahNumber,
													"data-surah-name": group.surahName,
													"data-ayah-num": ayah.numberInSurah,
													"data-ayah-page": ayah.page ?? currentPage,
													ref: isActiveAyah ? activeAyahRef : null,
													role: "button",
													tabIndex: 0,
													onClick: () => handleAyahClick(group.surahNumber, group.surahName, group.ayahs, idx),
													onKeyDown: (e) => {
														if (e.key === "Enter" || e.key === " ") {
															e.preventDefault();
															handleAyahClick(group.surahNumber, group.surahName, group.ayahs, idx);
														}
													},
													title: `اضغط لتشغيل ${group.surahName} آية ${toArabicIndic(ayah.numberInSurah)} وعرض التفسير تحتها`,
													className: `inline cursor-pointer rounded-lg px-1 py-0.5 transition-colors ${isActiveAyah ? "bg-[#14533C]/15 dark:bg-[#34A87E]/25 ring-1 ring-[#14533C]/35 dark:ring-[#66C7A3]/45" : bookmark?.surahNumber === group.surahNumber && bookmark?.ayahNumber === ayah.numberInSurah && ayah.numberInSurah > 1 ? "bg-[#FBF6EA] dark:bg-[#241E12] ring-2 ring-[#C9B382]/75" : "hover:bg-[#9A7B3E]/12 dark:hover:bg-[#D9B96F]/10"}`,
													children: [
														/* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: hifzMode && !revealedAyahKeys[`${group.surahNumber}-${ayah.numberInSurah}`] ? "blur-[7px] hover:blur-[2px] transition-[filter] duration-200 select-none" : "transition-[filter] duration-200",
															children: ayah.text
														}),
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
															className: `inline-flex items-center justify-center align-middle mx-1.5 select-none ${isActiveAyah ? "text-[#14533C] dark:text-[#66C7A3] font-bold" : "text-[#9A7B3E] dark:text-[#D9B96F]"}`,
															style: { fontSize: `${Math.round(fontSize * .68)}px` },
															children: [
																isActiveAyah && isAudioPlaying && /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-4 h-4 ml-1 inline animate-pulse" }),
																"﴿",
																toArabicIndic(ayah.numberInSurah),
																"﴾"
															]
														}),
														" "
													]
												}), isTafsirHere && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													dir: "rtl",
													className: "block w-full my-3 text-right font-sans rounded-xl bg-white/95 dark:bg-[#101916] border border-[#14533C]/25 dark:border-[#5DC69F]/30 border-r-4 border-r-[#14533C] dark:border-r-[#66C7A3] p-4 shadow-sm space-y-1.5 animate-fade-in",
													style: {
														fontSize: "14px",
														lineHeight: 1.75
													},
													onClick: (e) => e.stopPropagation(),
													children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
														className: "flex items-center justify-between gap-3",
														children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
															className: "text-xs font-semibold text-[#14533C] dark:text-[#66C7A3] inline-flex items-center gap-1.5",
															children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookText, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
																"التفسير الميسّر · ",
																group.surahName,
																" · الآية ",
																toArabicIndic(ayah.numberInSurah)
															] })]
														}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
															type: "button",
															onClick: () => setTafsirOpen(false),
															className: "w-7 h-7 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center shrink-0 text-[#575A55] dark:text-[#B4B9B3]",
															"aria-label": "إغلاق التفسير",
															children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-3.5 h-3.5" })
														})]
													}), tafsirLoading ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
														className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
														children: "جارٍ تحميل التفسير الميسّر..."
													}) : tafsirError ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
														className: "text-xs text-amber-700 dark:text-amber-300",
														children: tafsirError
													}) : /* @__PURE__ */ import_jsx_runtime.jsx("p", {
														className: "text-sm text-[#2F332E] dark:text-[#E2E6E1]",
														children: tafsirText
													})]
												})]
											}, `${group.surahNumber}-${ayah.numberInSurah}`);
										})
									})] }, group.surahNumber))
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "mt-10 pt-5 border-t border-[#9A7B3E]/30 flex items-center justify-between gap-3",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											disabled: currentPage <= 1,
											onClick: () => setCurrentPage((p) => Math.max(1, p - 1)),
											className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#9A7B3E]/40 text-xs font-medium hover:bg-[#9A7B3E]/10 disabled:opacity-35 transition-colors",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الصفحة السابقة" })]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-xs opacity-75 tabular-nums",
											children: [
												toArabicIndic(currentPage),
												" / ",
												toArabicIndic(604)
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											disabled: currentPage >= 604,
											onClick: () => setCurrentPage((p) => Math.min(604, p + 1)),
											className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#9A7B3E]/40 text-xs font-medium hover:bg-[#9A7B3E]/10 disabled:opacity-35 transition-colors",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الصفحة التالية" }), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4" })]
										})
									]
								})
							] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "relative flex flex-col items-center text-center mb-6 pb-5 border-b border-[#9A7B3E]/35",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "w-full max-w-md flex items-center justify-center gap-4",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "flex-1 h-px bg-gradient-to-l from-[#9A7B3E]/60 to-transparent" }),
												/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
													className: "font-editorial text-2xl sm:text-3xl font-bold tracking-normal",
													children: activeSurah.name
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "flex-1 h-px bg-gradient-to-r from-[#9A7B3E]/60 to-transparent" })
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "mt-2 text-xs opacity-70",
											children: [
												activeSurah.revelationType,
												" · عدد الآيات: ",
												toArabicIndic(activeSurah.ayahCount),
												activeSurah.ayahs[0]?.page ? ` · يبدأ في صفحة ${toArabicIndic(activeSurah.ayahs[0].page)}` : ""
											]
										}),
										activeSurah.ayahs.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "mt-2.5 text-[11px] text-[#14533C] dark:text-[#66C7A3] inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["اضغط على أي آية للاستماع إليها بصوت ", effectiveAyahReciter.name] })]
										})
									]
								}),
								loadingSurah && !activeSurah.ayahs.length ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "py-16 text-center text-sm opacity-75",
									children: [
										"جارٍ تحميل ",
										activeSurah.name,
										" كاملة بالرسم العثماني..."
									]
								}) : activeSurah.ayahs.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "py-12 text-center space-y-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm opacity-80",
										children: fetchError ?? "تعذّر تحميل هذه السورة الآن."
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => {
											setLoadingSurah(true);
											setFetchError(null);
											fetchSingleSurahFull(activeSurah.number).then((full) => {
												setLoadedSurah(full);
												setFetchError(null);
											}).catch(() => {
												setFetchError("تعذّر تحميل هذه السورة الآن، تأكد من الاتصال بالإنترنت.");
											}).finally(() => setLoadingSurah(false));
										},
										className: "inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#14533C] text-white text-xs font-medium hover:bg-[#0f422f]",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إعادة المحاولة" })]
									})]
								}) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [activeSurah.hasBismillah && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-quran text-center mb-8 opacity-95",
									style: { fontSize: `${Math.round(fontSize * .96)}px` },
									children: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "font-quran text-center sm:text-justify sm:[text-align-last:center] select-text",
									style: { fontSize: `${fontSize}px` },
									dir: "rtl",
									children: activeSurah.ayahs.map((ayah, idx) => {
										const realSurah = resolveRealSurahNumber(activeSurah.number);
										const isActiveAyah = currentTrack?.mode === "ayah" && currentTrack.surahNumber === activeSurah.number && currentTrack.ayahNumber === ayah.numberInSurah;
										const isTafsirHere = tafsirOpen && tafsirTarget?.surahNumber === realSurah && tafsirTarget?.ayahNumber === ayah.numberInSurah;
										return /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "contents",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												id: `mushaf-ayah-${activeSurah.number}-${ayah.numberInSurah}`,
												"data-surah-num": activeSurah.number,
												"data-surah-name": activeSurah.name,
												"data-ayah-num": ayah.numberInSurah,
												"data-ayah-page": ayah.page ?? currentPage,
												ref: isActiveAyah ? activeAyahRef : null,
												role: "button",
												tabIndex: 0,
												onClick: () => handleAyahClick(activeSurah.number, activeSurah.name, activeSurah.ayahs, idx),
												onKeyDown: (e) => {
													if (e.key === "Enter" || e.key === " ") {
														e.preventDefault();
														handleAyahClick(activeSurah.number, activeSurah.name, activeSurah.ayahs, idx);
													}
												},
												title: `اضغط لتشغيل الآية ${toArabicIndic(ayah.numberInSurah)} وعرض التفسير تحتها`,
												className: `inline cursor-pointer rounded-lg px-1 py-0.5 transition-colors ${isActiveAyah ? "bg-[#14533C]/15 dark:bg-[#34A87E]/25 ring-1 ring-[#14533C]/35 dark:ring-[#66C7A3]/45" : bookmark?.surahNumber === activeSurah.number && bookmark?.ayahNumber === ayah.numberInSurah && ayah.numberInSurah > 1 ? "bg-[#FBF6EA] dark:bg-[#241E12] ring-2 ring-[#C9B382]/75" : "hover:bg-[#9A7B3E]/12 dark:hover:bg-[#D9B96F]/10"}`,
												children: [
													/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: hifzMode && !revealedAyahKeys[`${activeSurah.number}-${ayah.numberInSurah}`] ? "blur-[7px] hover:blur-[2px] transition-[filter] duration-200 select-none" : "transition-[filter] duration-200",
														children: ayah.text
													}),
													" ",
													/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
														className: `inline-flex items-center justify-center align-middle mx-1.5 select-none ${isActiveAyah ? "text-[#14533C] dark:text-[#66C7A3] font-bold" : "text-[#9A7B3E] dark:text-[#D9B96F]"}`,
														style: { fontSize: `${Math.round(fontSize * .68)}px` },
														"aria-label": `تشغيل آية ${ayah.numberInSurah}`,
														children: [
															isActiveAyah && isAudioPlaying && /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-4 h-4 ml-1 inline animate-pulse" }),
															"﴿",
															toArabicIndic(ayah.numberInSurah),
															"﴾"
														]
													}),
													" "
												]
											}), isTafsirHere && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												dir: "rtl",
												className: "block w-full my-3 text-right font-sans rounded-xl bg-white/95 dark:bg-[#101916] border border-[#14533C]/25 dark:border-[#5DC69F]/30 border-r-4 border-r-[#14533C] dark:border-r-[#66C7A3] p-4 shadow-sm space-y-1.5 animate-fade-in",
												style: {
													fontSize: "14px",
													lineHeight: 1.75
												},
												onClick: (e) => e.stopPropagation(),
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex items-center justify-between gap-3",
													children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
														className: "text-xs font-semibold text-[#14533C] dark:text-[#66C7A3] inline-flex items-center gap-1.5",
														children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookText, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
															"التفسير الميسّر · ",
															activeSurah.name,
															" · الآية ",
															toArabicIndic(ayah.numberInSurah)
														] })]
													}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
														type: "button",
														onClick: () => setTafsirOpen(false),
														className: "w-7 h-7 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center shrink-0 text-[#575A55] dark:text-[#B4B9B3]",
														"aria-label": "إغلاق التفسير",
														children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-3.5 h-3.5" })
													})]
												}), tafsirLoading ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
													children: "جارٍ تحميل التفسير الميسّر..."
												}) : tafsirError ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "text-xs text-amber-700 dark:text-amber-300",
													children: tafsirError
												}) : /* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "text-sm text-[#2F332E] dark:text-[#E2E6E1]",
													children: tafsirText
												})]
											})]
										}, ayah.numberInSurah);
									})
								})] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "mt-10 pt-5 border-t border-[#9A7B3E]/30 flex flex-wrap items-center justify-between gap-3 text-xs",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2",
										children: [activeSurah.number > 1 && activeSurah.number <= 114 && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => {
												setSelectedSurahNum(activeSurah.number - 1);
												window.scrollTo({
													top: 0,
													behavior: "smooth"
												});
											},
											className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#9A7B3E]/35 hover:bg-[#9A7B3E]/10",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "السورة السابقة" })]
										}), activeSurah.number < 114 && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => {
												setSelectedSurahNum(activeSurah.number + 1);
												window.scrollTo({
													top: 0,
													behavior: "smooth"
												});
											},
											className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#9A7B3E]/35 hover:bg-[#9A7B3E]/10",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "السورة التالية" }), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-3.5 h-3.5" })]
										})]
									}), activeSurah.ayahs.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => {
											const activeMatch = currentTrack?.mode === "ayah" && currentTrack.surahNumber === activeSurah.number && currentTrack.ayahNumber;
											const chosenAyahNum = activeMatch ? currentTrack.ayahNumber : activeSurah.ayahs[0]?.numberInSurah ?? 1;
											const chosenText = (activeMatch && currentTrack.ayahText ? currentTrack.ayahText : activeSurah.ayahs[0]?.text) ?? "";
											const realSurah = activeSurah.number === 1001 || activeSurah.number === 1002 ? 2 : activeSurah.number;
											onOpenCardMaker(chosenText, `${activeSurah.name} · الآية ${toArabicIndic(chosenAyahNum)}`, {
												surahNumber: realSurah,
												ayahNumbers: [chosenAyahNum]
											});
										},
										className: "inline-flex items-center gap-1.5 font-medium text-[#9A7B3E] dark:text-[#E2C27A] hover:underline",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Palette, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تصميم بطاقة بآية" })]
									})]
								}),
								fetchError && activeSurah.ayahs.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-3 text-xs text-amber-700 dark:text-amber-300 text-center",
									children: fetchError
								})
							] })
						})
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-8",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-col md:flex-row md:items-end justify-between gap-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
								className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
								children: [
									"اختر القارئ / الشيخ (",
									toArabicIndic(filteredReciters.length),
									" قارئ)"
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5",
								children: recitersLoading ? "جارٍ تحديث قائمة جميع قراء العالم الإسلامي..." : "القراء المميزون بالوسم «آية بآية» يعملون داخل المصحف وفي الفيديو بالصفحة الرئيسية."
							})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2 w-full md:w-auto",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "relative flex-1 md:w-64",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-[#8E928C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "search",
										value: reciterSearch,
										onChange: (e) => setReciterSearch(e.target.value),
										placeholder: "ابحث باسم الشيخ أو القارئ...",
										className: "w-full pr-9 pl-3 py-2 rounded-lg bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-sm"
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									disabled: recitersLoading,
									onClick: onRefreshReciters,
									className: "w-9 h-9 rounded-lg border border-[#181A18]/12 dark:border-white/12 bg-white dark:bg-[#121A17] flex items-center justify-center hover:bg-[#F4F1EA] dark:hover:bg-white/5 shrink-0 disabled:opacity-50",
									title: "تحديث قائمة القراء",
									"aria-label": "تحديث قائمة القراء",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: `w-4 h-4 ${recitersLoading ? "animate-spin" : ""}` })
								})]
							})]
						}),
						recitersError && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-amber-700 dark:text-amber-300",
							children: recitersError
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								{
									id: "all",
									label: `الكل (${toArabicIndic(reciters.length)})`
								},
								{
									id: "ayah",
									label: `يدعم تلاوة الآيات (${toArabicIndic(ayahSupportedReciters.length)})`
								},
								{
									id: "murattal",
									label: "مرتّل"
								},
								{
									id: "mujawwad",
									label: "مجوّد ومعلّم"
								}
							].map((chip) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setReciterFilter(chip.id),
								className: `text-xs font-medium px-3.5 py-2 rounded-lg border transition-colors whitespace-nowrap ${reciterFilter === chip.id ? "bg-[#14533C] text-white border-[#14533C]" : "bg-white dark:bg-[#121A17] border-[#181A18]/12 dark:border-white/12 text-[#575A55] dark:text-[#B4B9B3] hover:border-[#14533C]/40"}`,
								children: chip.label
							}, chip.id))
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5",
							children: displayedReciters.map((reciter) => {
								const isSelected = selectedReciter.id === reciter.id;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => onSelectReciter(reciter),
									className: `text-right rounded-2xl p-5 border transition-colors ${isSelected ? "bg-[#14533C] text-white border-[#14533C] dark:bg-[#1E5C46] dark:border-[#5DC69F]/40" : "bg-white dark:bg-[#121A17] border-[#181A18]/10 dark:border-white/10 hover:border-[#14533C]/40"}`,
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: `w-10 h-10 rounded-full flex items-center justify-center font-editorial text-lg font-bold shrink-0 ${isSelected ? "bg-white/20 text-white" : "bg-[#14533C]/10 text-[#14533C] dark:bg-[#5DC69F]/15 dark:text-[#66C7A3]"}`,
												children: "ق"
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-1.5 min-w-0",
												children: [reciter.everyAyahFolder && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: `text-[10px] font-medium px-2 py-0.5 rounded-md whitespace-nowrap ${isSelected ? "bg-white/20 text-white" : "bg-[#14533C]/10 text-[#14533C] dark:bg-[#5DC69F]/15 dark:text-[#66C7A3]"}`,
													children: "آية بآية"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: `text-xs truncate ${isSelected ? "text-white/80" : "text-[#6B6E68] dark:text-[#9CA5A0]"}`,
													children: reciter.country
												})]
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
											className: "mt-4 text-sm font-semibold leading-snug",
											children: reciter.name
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: `mt-1 text-xs ${isSelected ? "text-white/75" : "text-[#6B6E68] dark:text-[#9CA5A0]"}`,
											children: reciter.style
										})
									]
								}, reciter.id);
							})
						}),
						!normReciterQuery && filteredReciters.length > visibleRecitersCount && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex justify-center pt-2",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setVisibleRecitersCount((c) => c + 36),
								className: "px-5 py-2.5 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-sm font-medium text-[#14533C] dark:text-[#66C7A3] hover:bg-[#F4F1EA] dark:hover:bg-white/5 transition-colors",
								children: [
									"عرض المزيد من القراء (",
									toArabicIndic(filteredReciters.length - visibleRecitersCount),
									" متبقي)"
								]
							})
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 sm:p-6",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#181A18]/8 dark:border-white/8",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
							className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
							children: ["تلاوات ", selectedReciter.name]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5",
							children: [
								"متاح ",
								toArabicIndic(filteredAudioSurahs.length),
								" سورة — اضغط على السورة للاستماع أو على أيقونة المصحف لفتحها."
							]
						})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative w-full sm:w-60",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-[#8E928C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "search",
								value: surahSearch,
								onChange: (e) => setSurahSearch(e.target.value),
								placeholder: "ابحث باسم أو رقم السورة...",
								className: "pr-9 pl-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0C1311] border border-[#181A18]/12 dark:border-white/12 text-sm w-full"
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5",
						children: filteredAudioSurahs.map((surah) => {
							const trackUrl = buildSurahAudioUrl(selectedReciter, surah.number);
							const isActive = currentTrack?.url === trackUrl && currentTrack?.mode !== "ayah";
							return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: `flex items-center justify-between gap-2 px-3 py-3 rounded-xl border transition-colors ${isActive ? "bg-[#14533C]/10 border-[#14533C]/40 dark:bg-[#5DC69F]/15 dark:border-[#5DC69F]/40" : "border-[#181A18]/8 dark:border-white/8 hover:bg-[#F8F6F1] dark:hover:bg-white/5"}`,
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										if (isActive) onTogglePlay();
										else onPlayTrack(selectedReciter, surah.number, `سورة ${surah.name}`);
									},
									className: "flex items-center gap-3 min-w-0 flex-1 text-right",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: `w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${isActive ? "bg-[#14533C] text-white" : "bg-[#F1EEE7] dark:bg-white/10 text-[#181A18] dark:text-[#EAE7E1]"}`,
										children: isActive && isAudioPlaying ? /* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-4 h-4" })
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9] truncate",
											children: ["سورة ", surah.name]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
											children: [
												surah.revelationType,
												" · ",
												toArabicIndic(surah.ayahCount),
												" آية"
											]
										})]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => {
										setSubTab("mushaf");
										openSurahInReader(surah.number);
									},
									className: "w-8 h-8 rounded-lg flex items-center justify-center text-[#6B6E68] dark:text-[#9CA5A0] hover:bg-[#14533C]/10 hover:text-[#14533C] dark:hover:text-[#66C7A3] transition-colors shrink-0",
									title: `فتح سورة ${surah.name} في المصحف`,
									"aria-label": `فتح سورة ${surah.name} في المصحف`,
									children: /* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-4 h-4" })
								})]
							}, surah.number);
						})
					})]
				})]
			})
		]
	});
}
export { MushafAudioView };
