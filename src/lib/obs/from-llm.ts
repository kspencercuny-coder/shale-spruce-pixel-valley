import { matchRole, sceneByRole, type DeskSkin, type SceneDef } from "./scenes";
import type { ObsHandle } from "./client";

export type LlmScene = {
  name: string;
  role: SceneDef["role"];
  skin: DeskSkin;
  title: string;
  lines: string[];
};

function safeName(raw: string) {
  const cleaned = raw
    .replace(/[\\/*?"<>|:]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 64);
  return cleaned || "Live";
}

/** Turn a freeform LLM reply into a scene plan. Does not talk to OBS. */
export function sceneFromLlmReply(reply: string, fallbackSkin: DeskSkin = "vice"): LlmScene {
  const text = reply.trim();
  const lower = text.toLowerCase();
  const skin: DeskSkin = /\btokyo\b|neon alley|shibuya/.test(lower) ? "tokyo" : fallbackSkin;
  const role = matchRole(text) ?? "live";

  const labeled = text.match(/(?:^|\n)\s*(?:scene|cut to|switch to)\s*[:\-]\s*(.+)/i)?.[1]?.trim();
  const heading = text.match(/^#{1,3}\s+(.+)$/m)?.[1]?.trim();
  const base = labeled || heading || sceneByRole(skin, role).name;
  const name = safeName(base.replace(/\*+/g, ""));

  const lines = text
    .split(/\n/)
    .map((line) => line.replace(/^[-*]\s+/, "").replace(/\*+/g, "").trim())
    .filter((line) => line && !line.startsWith("#") && !/^scene\s*[:\-]/i.test(line) && line.length <= 90)
    .slice(0, 4);

  return { name, role, skin, title: name, lines };
}

/** Create the scene if OBS doesn't have it, then cut program to it. */
export async function applyLlmScene(handle: ObsHandle, reply: string, fallbackSkin: DeskSkin = "vice") {
  const plan = sceneFromLlmReply(reply, fallbackSkin);
  const existing = await handle.listScenes();
  const found = existing.find((s) => s.name.toLowerCase() === plan.name.toLowerCase());
  if (!found) {
    try {
      await handle.createScene(plan.name);
    } catch {
      // Scene already exists or OBS refused the create; still try to cut.
    }
  }
  await handle.setScene(plan.name);
  return plan;
}
