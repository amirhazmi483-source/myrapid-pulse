import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CreditCard, Smartphone, CheckCircle2 } from "lucide-react";

type Phase = "idle" | "scanning" | "done";

export function TngScanDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (b: boolean) => void }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [balance] = useState(15.5);

  function start() {
    setPhase("scanning");
    setTimeout(() => setPhase("done"), 2200);
  }

  function close(b: boolean) {
    onOpenChange(b);
    if (!b) setTimeout(() => setPhase("idle"), 200);
  }

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-w-sm rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-center text-brand-deep">
            {phase === "done" ? "Touch 'n Go Balance" : "NFC Card Scanner"}
          </DialogTitle>
        </DialogHeader>

        {phase === "idle" && (
          <div className="flex flex-col items-center gap-4 pb-2">
            <div className="rounded-3xl bg-gradient-to-br from-brand to-brand-glow p-6 text-white w-full">
              <CreditCard className="h-10 w-10 mb-3 opacity-90" />
              <p className="text-xs uppercase tracking-wider opacity-80">Touch 'n Go</p>
              <p className="text-lg font-bold mt-1">•••• •••• •••• 4821</p>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Hold your physical TnG card against the back of your phone to check the balance.
            </p>
            <Button onClick={start} className="w-full rounded-full bg-brand hover:bg-brand-deep">
              Start Scan
            </Button>
          </div>
        )}

        {phase === "scanning" && (
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="relative">
              <div className="absolute inset-0 animate-ping rounded-full bg-brand/30" />
              <div className="absolute inset-0 animate-pulse rounded-full bg-brand/20" />
              <div className="relative rounded-full bg-brand/10 p-8">
                <Smartphone className="h-16 w-16 text-brand" />
              </div>
            </div>
            <p className="font-semibold text-brand-deep">Scanning card...</p>
            <p className="text-sm text-muted-foreground">Keep your card steady</p>
          </div>
        )}

        {phase === "done" && (
          <div className="flex flex-col items-center gap-3 pb-2">
            <CheckCircle2 className="h-12 w-12 text-status-green" />
            <p className="text-sm text-muted-foreground">Current Balance</p>
            <p className="text-5xl font-bold text-brand-deep">
              RM<span className="tabular-nums">{balance.toFixed(2)}</span>
            </p>
            <div className="w-full rounded-2xl bg-muted/60 p-3 text-xs text-muted-foreground">
              <div className="flex justify-between"><span>Last trip</span><span>LRT Kelana Jaya → KLCC</span></div>
              <div className="flex justify-between mt-1"><span>Fare</span><span className="font-semibold text-foreground">RM 2.40</span></div>
            </div>
            <Button onClick={() => close(false)} className="w-full rounded-full bg-brand hover:bg-brand-deep">
              Done
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
