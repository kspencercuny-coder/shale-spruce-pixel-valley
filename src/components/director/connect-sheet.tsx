import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet } from "@/components/ui/sheet";
import { useBoard } from "@/lib/obs/store";

export function ConnectSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const host = useBoard((s) => s.host);
  const port = useBoard((s) => s.port);
  const password = useBoard((s) => s.password);
  const setField = useBoard((s) => s.setField);
  const connect = useBoard((s) => s.connect);
  const disconnect = useBoard((s) => s.disconnect);
  const connection = useBoard((s) => s.connection);
  const error = useBoard((s) => s.error);
  const goLiveSec = useBoard((s) => s.goLiveSec);
  const brbSec = useBoard((s) => s.brbSec);
  const outSec = useBoard((s) => s.outSec);
  const setDuration = useBoard((s) => s.setDuration);

  return (
    <Sheet open={open} onOpenChange={onOpenChange} title="OBS + timing">
      <div className="flex flex-col gap-5">
        <p className="text-sm text-pretty text-muted-foreground">
          Demo runs the board here. To drive a real OBS, enable WebSocket under
          Tools → WebSocket Server Settings, then connect from the same network.
          A secure page may block the local wire — if it fails, keep Demo and
          call the cuts by eye.
        </p>
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2 flex flex-col gap-1.5">
            <Label htmlFor="host">OBS host</Label>
            <Input
              id="host"
              value={host}
              autoCapitalize="off"
              autoCorrect="off"
              onChange={(e) => setField("host", e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="port">Port</Label>
            <Input
              id="port"
              value={port}
              inputMode="numeric"
              onChange={(e) => setField("port", e.target.value)}
            />
          </div>
          <div className="col-span-3 flex flex-col gap-1.5">
            <Label htmlFor="pw">Password</Label>
            <Input
              id="pw"
              type="password"
              value={password}
              onChange={(e) => setField("password", e.target.value)}
            />
          </div>
        </div>
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <div className="flex gap-2">
          {connection === "obs" ? (
            <Button variant="outline" className="flex-1" onClick={() => void disconnect()}>
              Use demo
            </Button>
          ) : (
            <Button
              className="flex-1"
              disabled={connection === "connecting"}
              onClick={() => void connect()}
            >
              {connection === "connecting" ? "Connecting…" : "Connect OBS"}
            </Button>
          )}
        </div>
        <div className="h-px bg-border" />
        <div>
          <p className="mb-3 text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
            Holds
          </p>
          <div className="grid grid-cols-3 gap-2">
            <DurationField
              label="Go live"
              value={goLiveSec}
              onChange={(n) => setDuration("goLiveSec", n)}
            />
            <DurationField
              label="BRB"
              value={brbSec}
              onChange={(n) => setDuration("brbSec", n)}
            />
            <DurationField
              label="Out"
              value={outSec}
              onChange={(n) => setDuration("outSec", n)}
            />
          </div>
        </div>
      </div>
    </Sheet>
  );
}

function DurationField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label>{label}</Label>
      <Input
        inputMode="numeric"
        value={String(value)}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
      />
    </div>
  );
}
