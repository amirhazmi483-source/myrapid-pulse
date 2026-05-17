import { useState } from "react";
import { AlertTriangle, MapPin } from "lucide-react";
import { ReportSheet } from "./ReportSheet";
import type { MapReport } from "./types";

const initial: MapReport[] = [
  { id: "c1", type: "Broken Escalator", station: "KL Sentral", minutesAgo: 4, x: 0, y: 0 },
  { id: "c2", type: "Heavy Delay", station: "Masjid Jamek", minutesAgo: 12, x: 0, y: 0 },
  { id: "c3", type: "Overcrowded Platform", station: "Hab Pasar Seni", minutesAgo: 22, x: 0, y: 0 },
];

export function ReportScreen() {
  const [open, setOpen] = useState(false);
  const [reports, setReports] = useState<MapReport[]>(initial);

  function addReport(type: string) {
    setReports((r) => [
      { id: `c${Date.now()}`, type, station: "Your location", minutesAgo: 0, x: 0, y: 0 },
      ...r,
    ]);
    setOpen(false);
  }

  return (
    <div className="mt-4 px-4 pb-6">
      <div className="rounded-3xl bg-gradient-to-br from-status-red to-accent-yellow text-white p-5 shadow-card">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          <h2 className="text-lg font-bold">Crowdsourced Alerts</h2>
        </div>
        <p className="text-xs opacity-95 mt-1">Help commuters with real-time updates on stations, trains and buses.</p>
        <button
          onClick={() => setOpen(true)}
          className="mt-4 w-full rounded-full bg-white text-status-red py-3 font-bold text-sm active:scale-95 transition"
        >
          + New Report
        </button>
      </div>

      <h3 className="mt-5 text-base font-bold text-brand-deep">Latest community reports</h3>
      <ul className="mt-2 rounded-2xl border bg-card divide-y shadow-card">
        {reports.map((r) => (
          <li key={r.id} className="flex items-center gap-3 px-4 py-3">
            <div className="h-9 w-9 rounded-full bg-status-red/10 flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 text-status-red" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold">{r.type}</p>
              <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {r.station} · {r.minutesAgo}m ago
              </p>
            </div>
            <button className="text-[10px] font-bold text-brand uppercase">Confirm</button>
          </li>
        ))}
      </ul>

      <ReportSheet open={open} onOpenChange={setOpen} onSubmit={addReport} />
    </div>
  );
}
