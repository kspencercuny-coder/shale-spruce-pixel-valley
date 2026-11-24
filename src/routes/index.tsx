import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Cable, Clapperboard } from "lucide-react";
import { ConnectSheet } from "@/components/director/connect-sheet";
import { Macros } from "@/components/director/macros";
import { ProgramMonitor } from "@/components/director/program-monitor";
import { SceneGrid } from "@/components/director/scene-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { LlmSceneBox } from "@/components/director/llm-scene";
import { ShortsExport } from "@/components/shorts-export";
import { visibleScenes, useBoard } from "@/lib/obs/store";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const tick = useBoard((s) => s.tick);
  const connection = useBoard((s) => s.connection);
  const streaming = useBoard((s) => s.streaming);
  const skin = useBoard((s) => s.skin);
  const setSkin = useBoard((s) => s.setSkin);
  const cutTo = useBoard((s) => s.cutTo);
  const runMacro = useBoard((s) => s.runMacro);
  const cancelMacro = useBoard((s) => s.cancelMacro);
  const [open, setOpen] = useState(false);
  const connect = useBoard((s) => s.connect);
  const error = useBoard((s) => s.error);

  useEffect(() => {
    void connect();
  }, [connect]);

  useEffect(() => {
    const id = window.setInterval(() => tick(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [tick]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const scenes = visibleScenes(useBoard.getState().skin);
      if (e.key === "1" || e.key === "2" || e.key === "3" || e.key === "4") {
        const scene = scenes[Number(e.key) - 1];
        if (scene) void cutTo(scene.id);
      }
      if (e.key === "g" || e.key === "G") void runMacro("go-live");
      if (e.key === "b" || e.key === "B") void runMacro("brb");
      if (e.key === "o" || e.key === "O") void runMacro("out");
      if (e.key === "Escape") cancelMacro();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cutTo, runMacro, cancelMacro]);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col gap-5 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:gap-6 lg:px-6">
      <ShortsExport focus="c" />

      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-md border border-border bg-card">
            <Clapperboard className="size-4 text-foreground" strokeWidth={1.75} />
          </span>
          <div>
            <h1 className="font-display text-2xl leading-none tracking-tight">Cut</h1>
            <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
              Scene director
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {streaming ? (
            <Badge tone="live">
              <span className="size-1.5 rounded-full bg-live-foreground" />
              On air
            </Badge>
          ) : (
            <Badge tone={connection === "obs" ? "ok" : "muted"}>
              {connection === "obs" ? "OBS" : "Demo"}
            </Badge>
          )}
          <Button
            variant="outline"
            size="icon"
            aria-label="OBS connection"
            onClick={() => setOpen(true)}
          >
            <Cable />
          </Button>
        </div>
      </header>

      {connection !== "obs" ? (
        <p className="rounded-md border border-border bg-card px-3 py-2 text-xs text-muted-foreground">
          {connection === "connecting"
            ? "Connecting to OBS on this Mac…"
            : error ||
              "Still demo. OBS has to be open on this Mac with WebSocket on (Tools → WebSocket Server Settings, port 4455)."}
        </p>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start">
        <ProgramMonitor />
        <div className="flex flex-col gap-5">
          <Macros />
          <LlmSceneBox />
          <SceneGrid />
          <div className="flex items-center justify-between rounded-lg border border-border bg-card px-3.5 py-3">
            <div>
              <p className="text-sm font-medium">Tokyo desk</p>
              <p className="text-xs text-muted-foreground">Alternate scene set</p>
            </div>
            <Switch
              checked={skin === "tokyo"}
              onCheckedChange={(on) => setSkin(on ? "tokyo" : "vice")}
              aria-label="Tokyo desk"
            />
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground lg:text-left">
        Keys 1–4 cut · G go live · B BRB · O out
      </p>

      <ConnectSheet open={open} onOpenChange={setOpen} />
    </main>
  );
}
