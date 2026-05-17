import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { AlertTriangle, Snowflake, Clock, Wrench, Ticket, AlertOctagon, Send } from "lucide-react";

const reportTypes = [
  { id: "escalator", label: "Broken Escalator", Icon: Wrench, color: "text-status-red" },
  { id: "aircond", label: "Aircond Not Cold", Icon: Snowflake, color: "text-brand-glow" },
  { id: "delay", label: "Heavy Delay", Icon: Clock, color: "text-status-yellow" },
  { id: "ticket", label: "Ticket Machine Offline", Icon: Ticket, color: "text-status-red" },
  { id: "crowd", label: "Overcrowded Platform", Icon: AlertOctagon, color: "text-accent-yellow" },
  { id: "other", label: "Other Issue", Icon: AlertTriangle, color: "text-muted-foreground" },
];

const severities = ["Low", "Medium", "High"] as const;

export function ReportSheet({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (b: boolean) => void;
  onSubmit: (type: string) => void;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const [station, setStation] = useState("");
  const [severity, setSeverity] = useState<(typeof severities)[number]>("Medium");
  const [note, setNote] = useState("");

  function submit() {
    if (!picked) return;
    onSubmit(picked);
    setPicked(null);
    setStation("");
    setSeverity("Medium");
    setNote("");
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="rounded-t-3xl max-h-[88vh] overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-brand-deep">Report a transit issue</SheetTitle>
          <p className="text-xs text-muted-foreground text-left">
            Help fellow commuters know what's happening. Your report is shared instantly.
          </p>
        </SheetHeader>

        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">1 · Choose issue type</p>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {reportTypes.map(({ id, label, Icon, color }) => {
            const active = picked === label;
            return (
              <button
                key={id}
                onClick={() => setPicked(label)}
                className={`flex flex-col items-start gap-2 rounded-2xl border-2 p-3 text-left transition active:scale-95 ${
                  active ? "border-brand bg-brand/5" : "border-border bg-card hover:border-brand/50"
                }`}
              >
                <Icon className={`h-6 w-6 ${color}`} />
                <span className="text-xs font-semibold leading-tight">{label}</span>
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">2 · Station / Location</p>
        <input
          value={station}
          onChange={(e) => setStation(e.target.value)}
          placeholder="e.g. KL Sentral"
          className="mt-2 w-full rounded-xl border bg-background px-4 py-2.5 text-sm"
        />

        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">3 · Severity</p>
        <div className="mt-2 flex gap-2">
          {severities.map((s) => (
            <button
              key={s}
              onClick={() => setSeverity(s)}
              className={`flex-1 rounded-full py-2 text-xs font-bold border-2 transition ${
                severity === s
                  ? s === "High" ? "bg-status-red text-white border-status-red"
                  : s === "Medium" ? "bg-status-yellow text-brand-deep border-status-yellow"
                  : "bg-status-green text-white border-status-green"
                  : "border-border text-muted-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">4 · Add details (optional)</p>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          placeholder="What did you see?"
          className="mt-2 w-full rounded-xl border bg-background px-4 py-2.5 text-sm resize-none"
        />

        <button
          onClick={submit}
          disabled={!picked}
          className="mt-5 mb-2 w-full rounded-full bg-brand text-white py-3 font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-40 active:scale-95 transition"
        >
          <Send className="h-4 w-4" /> Submit Report
        </button>
      </SheetContent>
    </Sheet>
  );
}
