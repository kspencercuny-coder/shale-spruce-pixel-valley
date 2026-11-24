import { visibleScenes, useBoard } from "@/lib/obs/store";
import { cn } from "@/lib/utils";

export function SceneGrid() {
  const skin = useBoard((s) => s.skin);
  const currentId = useBoard((s) => s.currentId);
  const cutTo = useBoard((s) => s.cutTo);
  const scenes = visibleScenes(skin);

  return (
    <section className="flex flex-col gap-2">
      <p className="px-0.5 text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
        Scenes
      </p>
      <div className="grid grid-cols-2 gap-2">
        {scenes.map((scene) => {
          const on = scene.id === currentId;
          return (
            <button
              key={scene.id}
              type="button"
              aria-label={`Cut to ${scene.name}`}
              onClick={() => void cutTo(scene.id)}
              className={cn(
                "flex min-h-16 flex-col items-start justify-between rounded-lg border px-3.5 py-3 text-left transition-[border-color,background-color,transform] duration-[var(--motion-quick)] ease-[var(--ease-out)] active:scale-[0.98]",
                on
                  ? "border-primary bg-secondary text-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  on ? "bg-live" : "bg-border-strong",
                )}
              />
              <span className="font-display text-lg leading-tight tracking-tight text-foreground">
                {scene.role === "soon"
                  ? "Soon"
                  : scene.role === "live"
                    ? "Live"
                    : scene.role === "brb"
                      ? "BRB"
                      : "Ending"}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
