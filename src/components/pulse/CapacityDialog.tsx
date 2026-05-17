import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CapacityBar } from "./CapacityBar";
import type { TransitArrival } from "./types";
import { Train } from "lucide-react";

export function CapacityDialog({
  arrival,
  onClose,
}: {
  arrival: TransitArrival | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={!!arrival} onOpenChange={(b) => !b && onClose()}>
      <DialogContent className="max-w-sm rounded-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-brand-deep">
            <span
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-white text-xs font-bold"
              style={{ background: arrival?.color }}
            >
              {arrival?.line}
            </span>
            {arrival?.destination}
          </DialogTitle>
        </DialogHeader>
        {arrival && (
          <>
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Arriving in</p>
                <p className="text-3xl font-bold text-brand-deep">{arrival.etaMin} min</p>
              </div>
              <CapacityBar capacity={arrival.capacity} showLabel />
            </div>

            <div className="mt-3">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Live coach capacity</p>
              <div className="space-y-2">
                {arrival.coaches.map((c) => {
                  const cfg = {
                    low: { color: "bg-status-green", label: "Empty" },
                    medium: { color: "bg-status-yellow", label: "Moderate" },
                    high: { color: "bg-status-red", label: "Full" },
                  }[c.capacity];
                  const w = c.capacity === "low" ? "w-1/3" : c.capacity === "medium" ? "w-2/3" : "w-full";
                  return (
                    <div key={c.id} className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 w-20">
                        <Train className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Coach {c.id}</span>
                      </div>
                      <div className="flex-1 h-2.5 rounded-full bg-muted overflow-hidden">
                        <div className={`h-full ${cfg.color} ${w} transition-all`} />
                      </div>
                      <span className="text-xs w-16 text-right text-muted-foreground">{cfg.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-[11px] text-muted-foreground mt-2 text-center">
              Tip: Walk to the {arrival.coaches.findIndex((c) => c.capacity === "low") + 1
                ? `Coach ${arrival.coaches.find((c) => c.capacity === "low")?.id} area`
                : "rear of platform"} for the most seats.
            </p>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
