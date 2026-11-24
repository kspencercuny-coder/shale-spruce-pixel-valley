import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as Pause, c as Cable, i as Radio, o as LogOut, r as Square, s as Clapperboard, t as X } from "../_libs/lucide-react.mjs";
import { a as DialogPortal, d as Slot, i as DialogOverlay, n as DialogClose, o as DialogTitle, r as DialogContent, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/@radix-ui/react-switch+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-HPULmvt3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[opacity,transform,background-color,color] duration-[var(--motion-quick)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:opacity-90",
			secondary: "bg-secondary text-secondary-foreground hover:bg-muted",
			outline: "border border-border bg-transparent text-foreground hover:bg-secondary",
			ghost: "text-muted-foreground hover:bg-secondary hover:text-foreground",
			live: "bg-live text-live-foreground hover:opacity-90",
			danger: "bg-danger text-danger-foreground hover:opacity-90"
		},
		size: {
			default: "h-11 rounded-md px-4 text-sm",
			sm: "h-9 rounded-sm px-3 text-sm",
			lg: "min-h-14 h-auto rounded-lg px-4 py-2.5 text-sm",
			icon: "size-11 rounded-md"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
function Input({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		className: cn("flex h-11 w-full rounded-md border border-border bg-secondary px-3 text-sm text-foreground", "placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className),
		...props
	});
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: cn("text-xs font-medium tracking-wide text-muted-foreground", className),
		...props
	});
}
function Sheet({ open, onOpenChange, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-overlay data-[state=open]:animate-in" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: cn("fixed inset-x-0 bottom-0 z-50 max-h-[88vh] overflow-y-auto rounded-t-xl border border-border bg-card p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-float", "sm:inset-auto sm:top-1/2 sm:left-1/2 sm:w-full sm:max-w-md sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-xl"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-display text-xl tracking-tight text-foreground",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
					})
				})]
			}), children]
		})] })
	});
}
var DESK_SCENES = [
	{
		id: "soon",
		name: "Starting Soon",
		skin: "vice",
		role: "soon"
	},
	{
		id: "live",
		name: "Live",
		skin: "vice",
		role: "live"
	},
	{
		id: "brb",
		name: "BRB",
		skin: "vice",
		role: "brb"
	},
	{
		id: "end",
		name: "Ending",
		skin: "vice",
		role: "end"
	},
	{
		id: "soon-tokyo",
		name: "Starting Soon / Tokyo",
		skin: "tokyo",
		role: "soon"
	},
	{
		id: "live-tokyo",
		name: "Live / Tokyo",
		skin: "tokyo",
		role: "live"
	},
	{
		id: "brb-tokyo",
		name: "BRB / Tokyo",
		skin: "tokyo",
		role: "brb"
	},
	{
		id: "end-tokyo",
		name: "Ending / Tokyo",
		skin: "tokyo",
		role: "end"
	}
];
function scenesForSkin(skin) {
	return DESK_SCENES.filter((s) => s.skin === skin);
}
function sceneByRole(skin, role) {
	return DESK_SCENES.find((s) => s.skin === skin && s.role === role);
}
async function connectObs(opts) {
	const { OBSWebSocket } = await import("../_libs/obs-websocket-js.mjs").then((n) => n.t);
	const obs = new OBSWebSocket();
	await obs.connect(opts.url, opts.password || void 0);
	const onScene = (fn) => {
		const handler = (event) => fn(event.sceneName);
		obs.on("CurrentProgramSceneChanged", handler);
		return () => obs.off("CurrentProgramSceneChanged", handler);
	};
	return {
		async listScenes() {
			return (await obs.call("GetSceneList")).scenes.map((s) => ({ name: String(s.sceneName ?? "") })).filter((s) => s.name);
		},
		async currentScene() {
			return (await obs.call("GetCurrentProgramScene")).currentProgramSceneName;
		},
		async setScene(name) {
			await obs.call("SetCurrentProgramScene", { sceneName: name });
		},
		async streaming() {
			try {
				const res = await obs.call("GetStreamStatus");
				return Boolean(res.outputActive);
			} catch {
				return false;
			}
		},
		async disconnect() {
			await obs.disconnect();
		},
		onScene
	};
}
var handle = null;
var unsub = null;
var returnId = null;
async function pushScene(id) {
	const def = DESK_SCENES.find((s) => s.id === id);
	if (!handle || !def) return;
	const names = await handle.listScenes();
	const match = names.find((s) => s.name === def.name)?.name ?? names.find((s) => s.name.toLowerCase() === def.name.toLowerCase())?.name;
	if (match) await handle.setScene(match);
}
var useBoard = create()(persist((set, get) => ({
	skin: "vice",
	connection: "demo",
	error: null,
	host: "127.0.0.1",
	port: "4455",
	password: "",
	currentId: "soon",
	remoteScenes: [],
	streaming: false,
	goLiveSec: 120,
	brbSec: 120,
	outSec: 20,
	running: null,
	now: Date.now(),
	setSkin: (skin) => {
		const next = sceneByRole(skin, "soon").id;
		set({
			skin,
			currentId: next,
			running: null
		});
		pushScene(next);
	},
	setField: (k, v) => set({ [k]: v }),
	setDuration: (k, v) => set({ [k]: Math.max(5, Math.min(600, v)) }),
	cutTo: async (id) => {
		set({
			currentId: id,
			running: null
		});
		await pushScene(id);
	},
	runMacro: async (id) => {
		const { skin, goLiveSec, brbSec, outSec, currentId } = get();
		const live = sceneByRole(skin, "live");
		const soon = sceneByRole(skin, "soon");
		const brb = sceneByRole(skin, "brb");
		const end = sceneByRole(skin, "end");
		const now = Date.now();
		if (id === "go-live") {
			set({ currentId: soon.id });
			await pushScene(soon.id);
			set({ running: {
				id,
				label: "Going live",
				endsAt: now + goLiveSec * 1e3,
				totalMs: goLiveSec * 1e3,
				nextSceneId: live.id
			} });
			return;
		}
		if (id === "brb") {
			returnId = currentId;
			set({ currentId: brb.id });
			await pushScene(brb.id);
			set({ running: {
				id,
				label: "BRB hold",
				endsAt: now + brbSec * 1e3,
				totalMs: brbSec * 1e3,
				nextSceneId: returnId || live.id
			} });
			return;
		}
		set({ currentId: end.id });
		await pushScene(end.id);
		set({ running: {
			id,
			label: "Hard out",
			endsAt: now + outSec * 1e3,
			totalMs: outSec * 1e3,
			nextSceneId: end.id
		} });
	},
	cancelMacro: () => set({ running: null }),
	connect: async () => {
		const { host, port, password } = get();
		set({
			connection: "connecting",
			error: null
		});
		try {
			unsub?.();
			if (handle) await handle.disconnect().catch(() => void 0);
			handle = await connectObs({
				url: `ws://${host.trim()}:${port.trim() || "4455"}`,
				password
			});
			const remoteScenes = await handle.listScenes();
			const current = await handle.currentScene();
			const streaming = await handle.streaming();
			const matched = DESK_SCENES.find((s) => s.name === current)?.id ?? get().currentId;
			unsub = handle.onScene((name) => {
				const found = DESK_SCENES.find((s) => s.name === name)?.id;
				if (found) set({ currentId: found });
			});
			set({
				connection: "obs",
				remoteScenes,
				currentId: matched,
				streaming,
				error: null
			});
		} catch (err) {
			handle = null;
			set({
				connection: "error",
				error: err instanceof Error ? err.message : "Could not reach OBS"
			});
		}
	},
	disconnect: async () => {
		unsub?.();
		unsub = null;
		if (handle) await handle.disconnect().catch(() => void 0);
		handle = null;
		set({
			connection: "demo",
			remoteScenes: [],
			streaming: false,
			error: null
		});
	},
	tick: (t) => {
		const { running } = get();
		set({ now: t });
		if (!running) return;
		if (t >= running.endsAt) {
			const next = running.nextSceneId;
			set({
				running: null,
				currentId: next
			});
			pushScene(next);
		}
	}
}), {
	name: "cut-board",
	partialize: (s) => ({
		skin: s.skin,
		host: s.host,
		port: s.port,
		password: s.password,
		goLiveSec: s.goLiveSec,
		brbSec: s.brbSec,
		outSec: s.outSec
	}),
	onRehydrateStorage: () => (state) => {
		if (!state) return;
		if (!scenesForSkin(state.skin).some((s) => s.id === state.currentId)) state.currentId = sceneByRole(state.skin, "soon").id;
	}
}));
function visibleScenes(skin) {
	return scenesForSkin(skin);
}
function ConnectSheet({ open, onOpenChange }) {
	const host = useBoard((s) => s.host);
	const port = useBoard((s) => s.port);
	const password = useBoard((s) => s.password);
	const setField = useBoard((s) => s.setField);
	const connect = useBoard((s) => s.connect);
	const disconnect = useBoard((s) => s.disconnect);
	const connection = useBoard((s) => s.connection);
	const error = useBoard((s) => s.error);
	const goLiveSec = useBoard((s) => s.goLiveSec);
	const brbSec = useBoard((s) => s.brbSec);
	const outSec = useBoard((s) => s.outSec);
	const setDuration = useBoard((s) => s.setDuration);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open,
		onOpenChange,
		title: "OBS + timing",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-pretty text-muted-foreground",
					children: "Demo runs the board here. To drive a real OBS, enable WebSocket under Tools → WebSocket Server Settings, then connect from the same network. A secure page may block the local wire — if it fails, keep Demo and call the cuts by eye."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-2 flex flex-col gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "host",
								children: "OBS host"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "host",
								value: host,
								autoCapitalize: "off",
								autoCorrect: "off",
								onChange: (e) => setField("host", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "port",
								children: "Port"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "port",
								value: port,
								inputMode: "numeric",
								onChange: (e) => setField("port", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-3 flex flex-col gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "pw",
								children: "Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "pw",
								type: "password",
								value: password,
								onChange: (e) => setField("password", e.target.value)
							})]
						})
					]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-danger",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-2",
					children: connection === "obs" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						className: "flex-1",
						onClick: () => void disconnect(),
						children: "Use demo"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "flex-1",
						disabled: connection === "connecting",
						onClick: () => void connect(),
						children: connection === "connecting" ? "Connecting…" : "Connect OBS"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-border" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase",
					children: "Holds"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DurationField, {
							label: "Go live",
							value: goLiveSec,
							onChange: (n) => setDuration("goLiveSec", n)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DurationField, {
							label: "BRB",
							value: brbSec,
							onChange: (n) => setDuration("brbSec", n)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DurationField, {
							label: "Out",
							value: outSec,
							onChange: (n) => setDuration("outSec", n)
						})
					]
				})] })
			]
		})
	});
}
function DurationField({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			inputMode: "numeric",
			value: String(value),
			onChange: (e) => onChange(Number(e.target.value) || 0)
		})]
	});
}
function Macros() {
	const runMacro = useBoard((s) => s.runMacro);
	const cancelMacro = useBoard((s) => s.cancelMacro);
	const running = useBoard((s) => s.running);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-0.5 text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase",
				children: "Automate"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						className: "flex-col gap-1 py-3",
						onClick: () => void runMacro("go-live"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, {}), "Go live"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						variant: "secondary",
						className: "flex-col gap-1 py-3",
						onClick: () => void runMacro("brb"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {}), "BRB"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						variant: "outline",
						className: "flex-col gap-1 py-3",
						onClick: () => void runMacro("out"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}), "Out"]
					})
				]
			}),
			running ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "ghost",
				onClick: cancelMacro,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-3.5" }), "Cancel countdown"]
			}) : null
		]
	});
}
function formatRemain(ms) {
	const s = Math.max(0, Math.ceil(ms / 1e3));
	return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;
}
function ProgramMonitor() {
	const currentId = useBoard((s) => s.currentId);
	const running = useBoard((s) => s.running);
	const now = useBoard((s) => s.now);
	const skin = useBoard((s) => s.skin);
	const scene = DESK_SCENES.find((s) => s.id === currentId);
	const remain = running ? running.endsAt - now : 0;
	const progress = running ? 1 - remain / running.totalMs : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-baseline justify-between px-0.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase",
				children: "Program"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-[11px] text-muted-foreground tabular-nums",
				children: skin === "tokyo" ? "TOKYO DESK" : "VICE DESK"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-video overflow-hidden rounded-xl border border-border bg-monitor shadow-monitor",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SceneArt, {
				role: scene?.role ?? "soon",
				skin
			}), running ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-x-0 bottom-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-end justify-between px-4 pb-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] tracking-[0.16em] text-muted-foreground uppercase",
						children: running.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-3xl leading-none text-foreground tabular-nums",
						children: formatRemain(remain)
					})] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-0.5 bg-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full bg-primary transition-[width] duration-200 ease-linear",
						style: { width: `${Math.min(100, Math.max(0, progress * 100))}%` }
					})
				})]
			}) : null]
		})]
	});
}
function SceneArt({ role, skin }) {
	const copy = role === "soon" ? "STARTING SOON" : role === "live" ? "LIVE" : role === "brb" ? "BRB" : "END";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex h-full w-full flex-col items-center justify-center gap-3 px-6", skin === "tokyo" ? "bg-tokyo" : "bg-vice"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-live" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-center text-4xl leading-none tracking-display text-foreground text-balance sm:text-5xl",
				children: copy
			}),
			role === "live" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 flex w-2/3 gap-1",
				children: Array.from({ length: 12 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex-1 self-end rounded-sm bg-primary/25",
					style: { height: `${10 + i * 17 % 28}px` }
				}, i))
			}) : null
		]
	});
}
function SceneGrid() {
	const skin = useBoard((s) => s.skin);
	const currentId = useBoard((s) => s.currentId);
	const cutTo = useBoard((s) => s.cutTo);
	const scenes = visibleScenes(skin);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-0.5 text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase",
			children: "Scenes"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 gap-2",
			children: scenes.map((scene) => {
				const on = scene.id === currentId;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-label": `Cut to ${scene.name}`,
					onClick: () => void cutTo(scene.id),
					className: cn("flex min-h-16 flex-col items-start justify-between rounded-lg border px-3.5 py-3 text-left transition-[border-color,background-color,transform] duration-[var(--motion-quick)] ease-[var(--ease-out)] active:scale-[0.98]", on ? "border-primary bg-secondary text-foreground" : "border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-1.5 rounded-full", on ? "bg-live" : "bg-border-strong") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-lg leading-tight tracking-tight text-foreground",
						children: scene.role === "soon" ? "Soon" : scene.role === "live" ? "Live" : scene.role === "brb" ? "BRB" : "Ending"
					})]
				}, scene.id);
			})
		})]
	});
}
function Badge({ className, tone = "muted", children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide uppercase", tone === "muted" && "bg-secondary text-muted-foreground", tone === "live" && "bg-live text-live-foreground", tone === "ok" && "bg-ok/15 text-ok", tone === "warn" && "bg-warn/15 text-warn", className),
		children
	});
}
function Switch({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
		className: cn("peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-border bg-secondary transition-colors", "data-[state=checked]:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className),
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: "pointer-events-none block size-5 translate-x-0.5 rounded-full bg-foreground transition-transform data-[state=checked]:translate-x-[22px] data-[state=checked]:bg-primary-foreground" })
	});
}
function Home() {
	const tick = useBoard((s) => s.tick);
	const connection = useBoard((s) => s.connection);
	const streaming = useBoard((s) => s.streaming);
	const skin = useBoard((s) => s.skin);
	const setSkin = useBoard((s) => s.setSkin);
	const cutTo = useBoard((s) => s.cutTo);
	const runMacro = useBoard((s) => s.runMacro);
	const cancelMacro = useBoard((s) => s.cancelMacro);
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => tick(Date.now()), 250);
		return () => window.clearInterval(id);
	}, [tick]);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			const tag = e.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA") return;
			const scenes = visibleScenes(useBoard.getState().skin);
			if (e.key === "1" || e.key === "2" || e.key === "3" || e.key === "4") {
				const scene = scenes[Number(e.key) - 1];
				if (scene) cutTo(scene.id);
			}
			if (e.key === "g" || e.key === "G") runMacro("go-live");
			if (e.key === "b" || e.key === "B") runMacro("brb");
			if (e.key === "o" || e.key === "O") runMacro("out");
			if (e.key === "Escape") cancelMacro();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		cutTo,
		runMacro,
		cancelMacro
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-dvh w-full max-w-5xl flex-col gap-5 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:gap-6 lg:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex size-9 items-center justify-center rounded-md border border-border bg-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clapperboard, {
							className: "size-4 text-foreground",
							strokeWidth: 1.75
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl leading-none tracking-tight",
						children: "Cut"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] tracking-[0.16em] text-muted-foreground uppercase",
						children: "Scene director"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [streaming ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						tone: "live",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-live-foreground" }), "On air"]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						tone: connection === "obs" ? "ok" : "muted",
						children: connection === "obs" ? "OBS" : "Demo"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "icon",
						"aria-label": "OBS connection",
						onClick: () => setOpen(true),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cable, {})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgramMonitor, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Macros, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SceneGrid, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between rounded-lg border border-border bg-card px-3.5 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: "Tokyo desk"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Alternate scene set"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								checked: skin === "tokyo",
								onCheckedChange: (on) => setSkin(on ? "tokyo" : "vice"),
								"aria-label": "Tokyo desk"
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-xs text-muted-foreground lg:text-left",
				children: "Keys 1–4 cut · G go live · B BRB · O out"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectSheet, {
				open,
				onOpenChange: setOpen
			})
		]
	});
}
//#endregion
export { Home as component };
