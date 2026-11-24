import { Radio, Pause, LogOut, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBoard } from "@/lib/obs/store";

export function Macros() {
  const runMacro = useBoard((s) => s.runMacro);
  const cancelMacro = useBoard((s) => s.cancelMacro);
  const running = useBoard((s) => s.running);

  return (
    <section className="flex flex-col gap-2">
      <p className="px-0.5 text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
        Automate
      </p>
      <div className="grid grid-cols-3 gap-2">
        <Button
          size="lg"
          className="flex-col gap-1 py-3"
          onClick={() => void runMacro("go-live")}
        >
          <Radio />
          Go live
        </Button>
        <Button
          size="lg"
          variant="secondary"
          className="flex-col gap-1 py-3"
          onClick={() => void runMacro("brb")}
        >
          <Pause />
          BRB
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="flex-col gap-1 py-3"
          onClick={() => void runMacro("out")}
        >
          <LogOut />
          Out
        </Button>
      </div>
      {running ? (
        <Button variant="ghost" onClick={cancelMacro}>
          <Square className="size-3.5" />
          Cancel countdown
        </Button>
      ) : null}
    </section>
  );
}
