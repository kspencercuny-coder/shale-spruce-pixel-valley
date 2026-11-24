export type DeskSkin = "vice" | "tokyo";

export type SceneDef = {
  id: string;
  name: string;
  skin: DeskSkin;
  role: "soon" | "live" | "brb" | "end";
};

export const DESK_SCENES: SceneDef[] = [
  { id: "soon", name: "Starting Soon", skin: "vice", role: "soon" },
  { id: "live", name: "Live", skin: "vice", role: "live" },
  { id: "brb", name: "BRB", skin: "vice", role: "brb" },
  { id: "end", name: "Ending", skin: "vice", role: "end" },
  { id: "soon-tokyo", name: "Starting Soon / Tokyo", skin: "tokyo", role: "soon" },
  { id: "live-tokyo", name: "Live / Tokyo", skin: "tokyo", role: "live" },
  { id: "brb-tokyo", name: "BRB / Tokyo", skin: "tokyo", role: "brb" },
  { id: "end-tokyo", name: "Ending / Tokyo", skin: "tokyo", role: "end" },
];

export type MacroId = "go-live" | "brb" | "out";

export const MACRO_LABELS: Record<MacroId, string> = {
  "go-live": "Go live",
  brb: "BRB",
  out: "Hard out",
};

export function scenesForSkin(skin: DeskSkin) {
  return DESK_SCENES.filter((s) => s.skin === skin);
}

export function sceneByRole(skin: DeskSkin, role: SceneDef["role"]) {
  return DESK_SCENES.find((s) => s.skin === skin && s.role === role)!;
}

export function matchRole(name: string): SceneDef["role"] | null {
  const n = name.toLowerCase();
  if (n.includes("brb") || n.includes("be right")) return "brb";
  if (n.includes("end") || n.includes("outro") || n.includes("ending")) return "end";
  if (n.includes("soon") || n.includes("starting") || n.includes("intro")) return "soon";
  if (n === "live" || n.includes("live") || n.includes("program") || n.includes("game"))
    return "live";
  return null;
}
