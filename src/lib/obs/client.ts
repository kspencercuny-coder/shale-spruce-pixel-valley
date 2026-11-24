import type { SceneDef } from "./scenes";

export type RemoteScene = { name: string };

export type ObsHandle = {
  listScenes: () => Promise<RemoteScene[]>;
  currentScene: () => Promise<string>;
  setScene: (name: string) => Promise<void>;
  createScene: (name: string) => Promise<void>;
  streaming: () => Promise<boolean>;
  disconnect: () => Promise<void>;
  onScene: (fn: (name: string) => void) => () => void;
};

export async function connectObs(opts: {
  url: string;
  password: string;
}): Promise<ObsHandle> {
  const { OBSWebSocket } = await import("obs-websocket-js");
  const obs = new OBSWebSocket();
  await obs.connect(opts.url, opts.password || undefined);

  const onScene = (fn: (name: string) => void) => {
    const handler = (event: { sceneName: string }) => fn(event.sceneName);
    obs.on("CurrentProgramSceneChanged", handler);
    return () => obs.off("CurrentProgramSceneChanged", handler);
  };

  return {
    async listScenes() {
      const res = await obs.call("GetSceneList");
      return res.scenes
        .map((s) => ({ name: String(s.sceneName ?? "") }))
        .filter((s) => s.name);
    },
    async currentScene() {
      const res = await obs.call("GetCurrentProgramScene");
      return res.currentProgramSceneName;
    },
    async setScene(name: string) {
      await obs.call("SetCurrentProgramScene", { sceneName: name });
    },
    async createScene(name: string) {
      await obs.call("CreateScene", { sceneName: name });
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
    onScene,
  };
}

export function resolveRemoteName(
  scenes: RemoteScene[],
  def: SceneDef,
): string | null {
  const exact = scenes.find((s) => s.name === def.name);
  if (exact) return exact.name;
  const lower = def.name.toLowerCase();
  const fuzzy = scenes.find((s) => s.name.toLowerCase() === lower);
  return fuzzy?.name ?? null;
}
