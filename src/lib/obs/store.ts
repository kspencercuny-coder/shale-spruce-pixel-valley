import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  DESK_SCENES,
  type DeskSkin,
  type MacroId,
  type SceneDef,
  sceneByRole,
  scenesForSkin,
} from "./scenes";
import { connectObs, type ObsHandle, type RemoteScene } from "./client";
import { applyLlmScene, sceneFromLlmReply, type LlmScene } from "./from-llm";

type Connection = "demo" | "connecting" | "obs" | "error";

type MacroRun = {
  id: MacroId;
  label: string;
  endsAt: number;
  totalMs: number;
  nextSceneId: string;
};

type State = {
  skin: DeskSkin;
  connection: Connection;
  error: string | null;
  host: string;
  port: string;
  password: string;
  currentId: string;
  remoteScenes: RemoteScene[];
  streaming: boolean;
  goLiveSec: number;
  brbSec: number;
  outSec: number;
  running: MacroRun | null;
  now: number;
  setSkin: (s: DeskSkin) => void;
  setField: (k: "host" | "port" | "password", v: string) => void;
  setDuration: (k: "goLiveSec" | "brbSec" | "outSec", v: number) => void;
  cutTo: (id: string) => Promise<void>;
  applyReply: (reply: string) => Promise<LlmScene>;
  runMacro: (id: MacroId) => Promise<void>;
  cancelMacro: () => void;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  tick: (t: number) => void;
};

let handle: ObsHandle | null = null;
let unsub: (() => void) | null = null;
let returnId: string | null = null;

async function pushScene(id: string) {
  const def = DESK_SCENES.find((s) => s.id === id);
  if (!handle || !def) return;
  const names = await handle.listScenes();
  const match =
    names.find((s) => s.name === def.name)?.name ??
    names.find((s) => s.name.toLowerCase() === def.name.toLowerCase())?.name;
  if (match) await handle.setScene(match);
}

export const useBoard = create<State>()(
  persist(
    (set, get) => ({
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
        set({ skin, currentId: next, running: null });
        void pushScene(next);
      },
      setField: (k, v) => set({ [k]: v }),
      setDuration: (k, v) => set({ [k]: Math.max(5, Math.min(600, v)) }),
      cutTo: async (id) => {
        set({ currentId: id, running: null });
        await pushScene(id);
      },
      applyReply: async (reply) => {
        const { skin, connection } = get();
        const plan =
          handle && connection === "obs"
            ? await applyLlmScene(handle, reply, skin)
            : sceneFromLlmReply(reply, skin);
        const def = DESK_SCENES.find((s) => s.skin === plan.skin && s.role === plan.role);
        set({
          skin: plan.skin,
          currentId: def?.id ?? get().currentId,
          running: null,
          error: null,
        });
        if (handle && connection === "obs") {
          set({ remoteScenes: await handle.listScenes() });
        }
        return plan;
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
          set({
            running: {
              id,
              label: "Going live",
              endsAt: now + goLiveSec * 1000,
              totalMs: goLiveSec * 1000,
              nextSceneId: live.id,
            },
          });
          return;
        }
        if (id === "brb") {
          returnId = currentId;
          set({ currentId: brb.id });
          await pushScene(brb.id);
          set({
            running: {
              id,
              label: "BRB hold",
              endsAt: now + brbSec * 1000,
              totalMs: brbSec * 1000,
              nextSceneId: returnId || live.id,
            },
          });
          return;
        }
        set({ currentId: end.id });
        await pushScene(end.id);
        set({
          running: {
            id,
            label: "Hard out",
            endsAt: now + outSec * 1000,
            totalMs: outSec * 1000,
            nextSceneId: end.id,
          },
        });
      },
      cancelMacro: () => set({ running: null }),
      connect: async () => {
        const { host, port, password } = get();
        set({ connection: "connecting", error: null });
        try {
          unsub?.();
          if (handle) await handle.disconnect().catch(() => undefined);
          const url = `ws://${host.trim()}:${port.trim() || "4455"}`;
          handle = await connectObs({ url, password });
          const remoteScenes = await handle.listScenes();
          const current = await handle.currentScene();
          const streaming = await handle.streaming();
          const matched =
            DESK_SCENES.find((s) => s.name === current)?.id ?? get().currentId;
          unsub = handle.onScene((name) => {
            const found = DESK_SCENES.find((s) => s.name === name)?.id;
            if (found) set({ currentId: found });
          });
          set({
            connection: "obs",
            remoteScenes,
            currentId: matched,
            streaming,
            error: null,
          });
        } catch (err) {
          handle = null;
          const message =
            err instanceof Error ? err.message : "Could not reach OBS";
          set({ connection: "error", error: message });
        }
      },
      disconnect: async () => {
        unsub?.();
        unsub = null;
        if (handle) await handle.disconnect().catch(() => undefined);
        handle = null;
        set({
          connection: "demo",
          remoteScenes: [],
          streaming: false,
          error: null,
        });
      },
      tick: (t) => {
        const { running } = get();
        set({ now: t });
        if (!running) return;
        if (t >= running.endsAt) {
          const next = running.nextSceneId;
          set({ running: null, currentId: next });
          void pushScene(next);
        }
      },
    }),
    {
      name: "cut-board",
      partialize: (s) => ({
        skin: s.skin,
        host: s.host,
        port: s.port,
        password: s.password,
        goLiveSec: s.goLiveSec,
        brbSec: s.brbSec,
        outSec: s.outSec,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        const allowed = scenesForSkin(state.skin).some((s) => s.id === state.currentId);
        if (!allowed) {
          state.currentId = sceneByRole(state.skin, "soon").id;
        }
      },
    },
  ),
);

export function visibleScenes(skin: DeskSkin): SceneDef[] {
  return scenesForSkin(skin);
}
