import { useState } from "react";
import { Button } from "@/components/ui/button";

const CLIPS = [
  {
    id: "c",
    src: "/shorts/c.mp4",
    file: "short-c-night-drive.mp4",
    label: "C — Night drive",
    hint: "15s · 1080×1920 · iPhone-safe",
  },
  {
    id: "a",
    src: "/shorts/a.mp4",
    file: "short-a-desk-setup.mp4",
    label: "A — Desk",
    hint: "15s · 1080×1920 · iPhone-safe",
  },
  {
    id: "b",
    src: "/shorts/b.mp4",
    file: "short-b-hype-countdown.mp4",
    label: "B — Countdown",
    hint: "15s · 1080×1920 · iPhone-safe",
  },
] as const;

export function ShortsExport({ focus = "c" }: { focus?: "a" | "b" | "c" }) {
  const ordered = [...CLIPS].sort((x, y) => (x.id === focus ? -1 : y.id === focus ? 1 : 0));
  const [active, setActive] = useState(ordered[0]);
  const [status, setStatus] = useState("");

  async function shareClip() {
    setStatus("Preparing…");
    try {
      const res = await fetch(active.src);
      if (!res.ok) throw new Error("fetch failed");
      const blob = await res.blob();
      const file = new File([blob], active.file, { type: "video/mp4" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: active.label });
        setStatus("Share sheet open. Tap Save Video.");
        return;
      }
      setStatus("Share blocked in this app. Tap Open clip instead.");
    } catch (err) {
      if ((err as Error).name === "AbortError") {
        setStatus("Share cancelled.");
        return;
      }
      setStatus("Share blocked. Tap Open clip → Share → Save Video.");
    }
  }

  function openClip() {
    window.location.assign(active.src);
  }

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div>
          <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
            YouTube Shorts
          </p>
          <h2 className="font-display text-lg leading-none tracking-tight">{active.label}</h2>
        </div>
        <p className="text-xs text-muted-foreground">{active.hint}</p>
      </div>

      <div className="flex gap-2 px-4 pt-3">
        {ordered.map((clip) => (
          <button
            key={clip.id}
            type="button"
            onClick={() => {
              setActive(clip);
              setStatus("");
            }}
            className={`rounded-md border px-3 py-1.5 text-xs ${
              active.id === clip.id
                ? "border-border-strong bg-secondary text-foreground"
                : "border-border text-muted-foreground"
            }`}
          >
            {clip.id.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="px-4 py-3">
        <video
          key={active.src}
          className="mx-auto max-h-[62dvh] w-full rounded-md bg-monitor object-contain"
          src={active.src}
          controls
          playsInline
          preload="auto"
          controlsList="nodownload"
        />
      </div>

      <div className="flex flex-col gap-2 px-4 pb-4">
        <Button type="button" onClick={openClip}>
          Open clip (best on iPhone)
        </Button>
        <Button type="button" variant="outline" onClick={() => void shareClip()}>
          Share / Save to Photos
        </Button>
        <ol className="list-decimal space-y-1 pl-4 text-xs leading-relaxed text-muted-foreground">
          <li>Tap <span className="text-foreground">Open clip</span> — iOS should open the video full-screen.</li>
          <li>Tap the share icon → <span className="text-foreground">Save Video</span>.</li>
          <li>If you only see Copy: Settings → Photos → Grok → <span className="text-foreground">All Photos</span>.</li>
          <li>Then YouTube → + → Short → Recents.</li>
        </ol>
        {status ? <p className="text-xs text-ok">{status}</p> : null}
      </div>
    </section>
  );
}
