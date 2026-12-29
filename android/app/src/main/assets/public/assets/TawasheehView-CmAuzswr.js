import { Gt as WifiOff, J as require_jsx_runtime, Sn as Headphones, Tn as Download, Un as require_react, Wn as __toESM, Wt as X, Zt as Trash2, a as TAWASHEEH_TRACKS, dn as Pause, i as TAWASHEEH_ARTISTS, in as Search, kn as CircleCheck, o as formatBytesMb, r as removeOfflineTawasheeh, s as formatTrackDuration, t as downloadTawasheehOffline, un as Play, vn as LoaderCircle } from "./index-DE9t2BKo.js";
import { t as HardDrive } from "./hard-drive-BwkHbnMe.js";
// src/components/TawasheehView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function TawasheehView({ currentTrack, isPlaying, isLoading, offlineMap, onRefreshOffline, onPlayTrack, onTogglePlay }) {
	const [activeTab, setActiveTab] = import_react.useState("tobar");
	const [query, setQuery] = import_react.useState("");
	const [progressById, setProgressById] = import_react.useState({});
	const [errorById, setErrorById] = import_react.useState({});
	const [busyDeleteId, setBusyDeleteId] = import_react.useState(null);
	const abortRefs = import_react.useRef({});
	const offlineCount = Object.keys(offlineMap).length;
	const totalOfflineBytes = import_react.useMemo(() => Object.values(offlineMap).reduce((sum, m) => sum + (Number(m.sizeBytes) || 0), 0), [offlineMap]);
	const tabTracks = import_react.useMemo(() => {
		const base = activeTab === "offline" ? TAWASHEEH_TRACKS.filter((t) => Boolean(offlineMap[t.id])) : TAWASHEEH_TRACKS.filter((t) => t.artistId === activeTab);
		const q = query.trim().toLowerCase();
		if (!q) return base;
		return base.filter((t) => t.title.toLowerCase().includes(q) || t.subtitle.toLowerCase().includes(q) || t.artistName.toLowerCase().includes(q));
	}, [
		activeTab,
		offlineMap,
		query
	]);
	const handleDownload = async (track) => {
		if (progressById[track.id]) return;
		const controller = new AbortController();
		abortRefs.current[track.id] = controller;
		setErrorById((prev) => {
			const next = { ...prev };
			delete next[track.id];
			return next;
		});
		setProgressById((prev) => ({
			...prev,
			[track.id]: {
				loadedBytes: 0,
				totalBytes: track.sizeBytes,
				percent: 0
			}
		}));
		try {
			await downloadTawasheehOffline(track, (prog) => {
				setProgressById((prev) => ({
					...prev,
					[track.id]: prog
				}));
			}, controller.signal);
			await onRefreshOffline();
		} catch (err) {
			if (!controller.signal.aborted) {
				const msg = err instanceof Error ? err.message : "تعذّر التحميل، حاول مرة أخرى.";
				setErrorById((prev) => ({
					...prev,
					[track.id]: msg
				}));
			}
		} finally {
			delete abortRefs.current[track.id];
			setProgressById((prev) => {
				const next = { ...prev };
				delete next[track.id];
				return next;
			});
		}
	};
	const handleCancelDownload = (trackId) => {
		abortRefs.current[trackId]?.abort();
		delete abortRefs.current[trackId];
	};
	const handleDelete = async (track) => {
		setBusyDeleteId(track.id);
		try {
			await removeOfflineTawasheeh(track);
			await onRefreshOffline();
		} finally {
			setBusyDeleteId(null);
		}
	};
	const activeArtistInfo = activeTab === "offline" ? null : TAWASHEEH_ARTISTS[activeTab];
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		dir: "rtl",
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("section", {
				className: "rounded-3xl bg-gradient-to-bl from-[#14533C] via-[#104230] to-[#0B2D21] text-white p-6 sm:p-8 shadow-lg border border-[#E2C27A]/25",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "inline-flex items-center gap-2 text-xs font-semibold text-[#E2C27A]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Headphones, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "قسم صوتي مستقل يعمل في الخلفية وبدون إنترنت" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
								className: "text-2xl sm:text-3xl font-bold tracking-tight",
								children: "تواشيح وابتهالات"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm text-white/85 max-w-2xl leading-relaxed",
								children: "تراثيّات كاملة دون اجتزاء أو اختصار للشيخين نصر الدين طوبار وسيد النقشبندي. حمّل أي ابتهال للاستماع الكامل بدون إنترنت، ويستمر التشغيل بسلاسة أثناء التنقل بين أقسام يقين."
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "shrink-0 rounded-2xl bg-white/10 border border-white/15 px-4 py-3 text-xs space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2 text-[#E2C27A] font-semibold",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(HardDrive, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "المحمّل بدون نت" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-lg font-bold tabular-nums",
							children: [
								offlineCount,
								" مقطع",
								offlineCount === 0 ? "" : ` · ${formatBytesMb(totalOfflineBytes)}`
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex flex-wrap gap-2",
					children: [
						{
							id: "tobar",
							label: "نصر الدين طوبار",
							count: TAWASHEEH_TRACKS.filter((t) => t.artistId === "tobar").length
						},
						{
							id: "naqshabandi",
							label: "سيد النقشبندي",
							count: TAWASHEEH_TRACKS.filter((t) => t.artistId === "naqshabandi").length
						},
						{
							id: "offline",
							label: "المحمّل بدون نت",
							count: offlineCount
						}
					].map((tab) => {
						const active = activeTab === tab.id;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setActiveTab(tab.id),
							className: `px-4 py-2.5 rounded-2xl text-sm font-semibold border transition flex items-center gap-2 ${active ? "bg-[#14533C] text-white border-[#14533C] shadow-sm" : "bg-white dark:bg-[#141E1A] text-[#181A18] dark:text-[#EDEAE4] border-[#181A18]/12 dark:border-white/12 hover:border-[#14533C]/40"}`,
							children: [
								tab.id === "offline" && /* @__PURE__ */ import_jsx_runtime.jsx(WifiOff, { className: "w-4 h-4" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: tab.label }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: `px-2 py-0.5 rounded-full text-[11px] tabular-nums ${active ? "bg-white/20 text-white" : "bg-[#14533C]/10 dark:bg-white/10 text-[#14533C] dark:text-[#84D4B5]"}`,
									children: tab.count
								})
							]
						}, tab.id);
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [activeArtistInfo ? /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-xs sm:text-sm text-[#5E625D] dark:text-[#A5AEA8] leading-relaxed",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("strong", {
								className: "text-[#14533C] dark:text-[#66C7A3]",
								children: [activeArtistInfo.name, ":"]
							}),
							" ",
							activeArtistInfo.bio
						]
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs sm:text-sm text-[#5E625D] dark:text-[#A5AEA8]",
						children: "المقاطع المحفوظة داخل جهازك (Cache Storage + IndexedDB) لتعمل فورًا بدون اتصال بالإنترنت."
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative w-full sm:w-64 shrink-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-[#6B6E68] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "search",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: "ابحث عن ابتهال أو توشيح...",
							className: "w-full pr-9 pl-3 py-2 rounded-xl bg-white dark:bg-[#141E1A] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/40"
						})]
					})]
				})]
			}),
			tabTracks.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-3xl bg-white dark:bg-[#141E1A] border border-dashed border-[#181A18]/15 dark:border-white/15 p-10 text-center space-y-3",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(WifiOff, { className: "w-8 h-8 mx-auto text-[#14533C]/60 dark:text-[#66C7A3]/60" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9]",
						children: activeTab === "offline" ? "لا توجد ابتهالات محمّلة بدون إنترنت بعد." : "لا توجد نتائج مطابقة لبحثك."
					}),
					activeTab === "offline" && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
						children: "انتقل إلى تبويب «نصر الدين طوبار» أو «سيد النقشبندي» واضغط زر «تحميل» بجانب أي مقطع لحفظه."
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: tabTracks.map((track) => {
					const isCurrent = currentTrack?.id === track.id;
					const savedMeta = offlineMap[track.id];
					const prog = progressById[track.id];
					const errMsg = errorById[track.id];
					const isDeleting = busyDeleteId === track.id;
					return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: `rounded-2xl p-4 border transition flex flex-col gap-3 ${isCurrent ? "bg-[#14533C]/[0.07] dark:bg-[#14533C]/25 border-[#14533C]/50 shadow-sm" : "bg-white dark:bg-[#141E1A] border-[#181A18]/10 dark:border-white/10 hover:border-[#14533C]/35"}`,
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => {
										if (isCurrent) onTogglePlay();
										else onPlayTrack(track, tabTracks);
									},
									"aria-label": isCurrent && isPlaying ? `إيقاف ${track.title}` : `تشغيل ${track.title}`,
									className: `w-11 h-11 rounded-2xl shrink-0 flex items-center justify-center transition ${isCurrent ? "bg-[#14533C] text-white shadow" : "bg-[#14533C]/10 text-[#14533C] dark:bg-[#14533C]/30 dark:text-[#84D4B5] hover:bg-[#14533C] hover:text-white"}`,
									children: isCurrent && isLoading ? /* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : isCurrent && isPlaying ? /* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-5 h-5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-5 h-5 mr-0.5" })
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0 flex-1 space-y-1",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
											className: "text-sm sm:text-base font-bold text-[#181A18] dark:text-[#F2EFE9] leading-snug",
											children: track.title
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "text-xs text-[#5E625D] dark:text-[#A5AEA8]",
											children: [
												track.artistName,
												" · ",
												track.subtitle
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex flex-wrap items-center gap-2 pt-0.5 text-[11px] text-[#6B6E68] dark:text-[#9CA5A0] tabular-nums",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["المدة: ", formatTrackDuration(track.durationSec)] }),
												/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "·" }),
												/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["الحجم: ", formatBytesMb(savedMeta?.sizeBytes || track.sizeBytes)] }),
												savedMeta && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
													className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#14533C]/12 dark:bg-[#66C7A3]/15 text-[#14533C] dark:text-[#84D4B5] font-semibold",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3 h-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "محفوظ بدون نت" })]
												})
											]
										})
									]
								})]
							}),
							prog && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-1.5 pt-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between text-[11px] text-[#14533C] dark:text-[#84D4B5] tabular-nums",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
										"جارٍ التحميل: ",
										formatBytesMb(prog.loadedBytes),
										prog.totalBytes > 0 ? ` / ${formatBytesMb(prog.totalBytes)}` : ""
									] }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-bold",
										children: [prog.percent, "%"]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "h-2 rounded-full bg-[#14533C]/12 dark:bg-white/10 overflow-hidden",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "h-full rounded-full bg-[#14533C] dark:bg-[#66C7A3] transition-all duration-150",
										style: { width: `${Math.max(4, prog.percent)}%` }
									})
								})]
							}),
							errMsg && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-rose-700 dark:text-rose-300 bg-rose-500/10 border border-rose-500/25 rounded-xl px-3 py-1.5",
								children: errMsg
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2 pt-1 border-t border-[#181A18]/8 dark:border-white/8",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => isCurrent ? onTogglePlay() : onPlayTrack(track, tabTracks),
									className: "text-xs font-semibold text-[#14533C] dark:text-[#84D4B5] hover:underline",
									children: isCurrent && isPlaying ? "إيقاف مؤقت" : isCurrent ? "متابعة التشغيل" : "تشغيل الآن"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "flex items-center gap-2",
									children: prog ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => handleCancelDownload(track.id),
										className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs font-semibold hover:bg-rose-500/20",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إلغاء" })]
									}) : savedMeta ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										disabled: isDeleting,
										onClick: () => void handleDelete(track),
										className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs font-semibold hover:bg-rose-500/20 disabled:opacity-50",
										children: [isDeleting ? /* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "حذف المحفوظ" })]
									}) : /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => void handleDownload(track),
										className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#14533C]/10 dark:bg-white/10 text-[#14533C] dark:text-[#E2C27A] text-xs font-semibold hover:bg-[#14533C] hover:text-white transition",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تحميل بدون نت" })]
									})
								})]
							})
						]
					}, track.id);
				})
			})
		]
	});
}
export { TawasheehView };
