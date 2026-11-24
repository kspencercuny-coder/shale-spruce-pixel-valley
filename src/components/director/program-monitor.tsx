import { useBoard } from "@/lib/obs/store";
import { DESK_SCENES } from "@/lib/obs/scenes";
import { cn } from "@/lib/utils";

function formatRemain(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}

export function ProgramMonitor() {
  const currentId = useBoard((s) => s.currentId);
  const running = useBoard((s) => s.running);
  const now = useBoard((s) => s.now);
  const skin = useBoard((s) => s.skin);
  const scene = DESK_SCENES.find((s) => s.id === currentId);
  const remain = running ? running.endsAt - now : 0;
  const progress = running ? 1 - remain / running.totalMs : 0;

  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between px-0.5">
        <p className="text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
          Program
        </p>
        <p className="font-mono text-[11px] text-muted-foreground tabular-nums">
          {skin === "tokyo" ? "TOKYO DESK" : "VICE DESK"}
        </p>
      </div>
      <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-monitor shadow-monitor">
        <SceneArt role={scene?.role ?? "soon"} skin={skin} />
        {running ? (
          <div className="absolute inset-x-0 bottom-0">
            <div className="flex items-end justify-between px-4 pb-3">
              <div>
                <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                  {running.label}
                </p>
                <p className="font-display text-3xl leading-none text-foreground tabular-nums">
                  {formatRemain(remain)}
                </p>
              </div>
            </div>
            <div className="h-0.5 bg-border">
              <div
                className="h-full bg-primary transition-[width] duration-200 ease-linear"
                style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }}
              />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function SceneArt({
  role,
  skin,
}: {
  role: "soon" | "live" | "brb" | "end";
  skin: "vice" | "tokyo";
}) {
  const copy =
    role === "soon"
      ? "STARTING SOON"
      : role === "live"
        ? "LIVE"
        : role === "brb"
          ? "BRB"
          : "END";
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-3 px-6",
        skin === "tokyo" ? "bg-tokyo" : "bg-vice",
      )}
    >
      <span className="size-1.5 rounded-full bg-live" />
      <h2 className="font-display text-center text-4xl leading-none tracking-display text-foreground text-balance sm:text-5xl">
        {copy}
      </h2>
      {role === "live" ? (
        <div className="mt-2 flex w-2/3 gap-1">
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="flex-1 self-end rounded-sm bg-primary/25"
              style={{ height: `${10 + ((i * 17) % 28)}px` }}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
