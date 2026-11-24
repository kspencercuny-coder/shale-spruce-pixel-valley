import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useBoard } from "@/lib/obs/store";

const STARTER = `Scene: Starting Soon
Tokyo rainy alley
- Desk is up
- One chat question`;

export function LlmSceneBox() {
  const applyReply = useBoard((s) => s.applyReply);
  const connection = useBoard((s) => s.connection);
  const [text, setText] = useState(STARTER);
  const [note, setNote] = useState("Reading the reply…");
  const [busy, setBusy] = useState(false);

  async function run(reply: string) {
    const body = reply.trim();
    if (!body) return;
    setBusy(true);
    try {
      const plan = await applyReply(body);
      const where = connection === "obs" ? "OBS" : "demo board";
      setNote(`Cut ${where} → ${plan.name}`);
    } catch (err) {
      setNote(err instanceof Error ? err.message : "Could not cut");
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    void run(STARTER);
    // Run once when the board opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="flex flex-col gap-2 rounded-lg border border-border bg-card p-3.5">
      <div>
        <p className="text-sm font-medium">LLM scene</p>
        <p className="text-xs text-muted-foreground">Paste a reply. It cuts the matching scene.</p>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        className="w-full resize-none rounded-md border border-border bg-monitor px-3 py-2 text-sm text-foreground outline-none"
        aria-label="LLM reply"
      />
      <Button type="button" disabled={busy} onClick={() => void run(text)}>
        {busy ? "Cutting…" : "Cut scene"}
      </Button>
      {note ? <p className="text-xs text-ok">{note}</p> : null}
    </section>
  );
}
