import { useState } from "react";
import { Search, ChevronLeft, Download, Locate, Info, AlertTriangle } from "lucide-react";
import { CapacityDialog } from "./CapacityDialog";
import { ReportSheet } from "./ReportSheet";
import { CapacityBar } from "./CapacityBar";
import { GoogleMapView } from "./GoogleMapView";
import type { TransitArrival, MapReport } from "./types";

const filters = ["All", "LRT", "MRT", "MRL", "BRT"];

const initialReports: MapReport[] = [
  { id: "r1", type: "Broken Escalator", station: "KL Sentral", minutesAgo: 4, x: 48, y: 60 },
  { id: "r2", type: "Heavy Delay", station: "Masjid Jamek", minutesAgo: 12, x: 52, y: 38 },
];

const arrivals: TransitArrival[] = [
  {
    line: "5",
    destination: "Kelana Jaya → Gombak",
    etaMin: 3,
    capacity: "medium",
    color: "oklch(0.62 0.20 25)",
    coaches: [
      { id: 1, capacity: "low" },
      { id: 2, capacity: "medium" },
      { id: 3, capacity: "medium" },
      { id: 4, capacity: "high" },
    ],
  },
  {
    line: "8",
    destination: "Kajang Line → Kwasa Damansara",
    etaMin: 7,
    capacity: "low",
    color: "oklch(0.55 0.18 145)",
    coaches: [
      { id: 1, capacity: "low" },
      { id: 2, capacity: "low" },
      { id: 3, capacity: "medium" },
      { id: 4, capacity: "low" },
    ],
  },
  {
    line: "1",
    destination: "Pulau Sebang → Batu Caves",
    etaMin: 11,
    capacity: "high",
    color: "oklch(0.40 0.18 260)",
    coaches: [
      { id: 1, capacity: "high" },
      { id: 2, capacity: "high" },
      { id: 3, capacity: "medium" },
      { id: 4, capacity: "high" },
    ],
  },
];

export function RailMapScreen() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<TransitArrival | null>(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [reports, setReports] = useState<MapReport[]>(initialReports);

  function addReport(type: string) {
    setReports((r) => [
      ...r,
      { id: `r${Date.now()}`, type, station: "Your location", minutesAgo: 0, x: 45 + Math.random() * 20, y: 45 + Math.random() * 20 },
    ]);
    setReportOpen(false);
  }

  return (
    <div className="mt-4">
      {/* Search bar */}
      <div className="mx-4 rounded-full bg-card shadow-card border flex items-center gap-3 px-2 py-2.5">
        <button className="h-9 w-9 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="h-5 w-5 text-brand" />
        </button>
        <Search className="h-5 w-5 text-muted-foreground" />
        <span className="text-muted-foreground text-base">Rail station</span>
      </div>

      {/* Filter chips */}
      <div className="mt-4 px-4 flex items-center gap-5 overflow-x-auto">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`whitespace-nowrap text-base font-bold pb-1 ${
              filter === f
                ? "text-brand"
                : "text-foreground/70"
            }`}
          >
            {filter === f && (
              <span className="inline-block mr-1.5 h-4 w-4 rounded-full bg-brand text-white text-[10px] leading-4 text-center align-middle">✓</span>
            )}
            {f}
          </button>
        ))}
      </div>

      {/* Map (Google Maps) */}
      <div className="mt-3 mx-4 relative">
        <GoogleMapView height={380} />

        {/* Floating controls */}
        <div className="absolute right-3 bottom-20 flex flex-col gap-2">
          <button className="h-10 w-10 rounded-full bg-white shadow-lg flex items-center justify-center">
            <Download className="h-5 w-5 text-brand-deep" />
          </button>
          <button className="h-10 w-10 rounded-full bg-white shadow-lg flex items-center justify-center">
            <Locate className="h-5 w-5 text-brand-deep" />
          </button>
          <button className="h-10 w-10 rounded-full bg-white shadow-lg flex items-center justify-center">
            <Info className="h-5 w-5 text-brand-deep" />
          </button>
        </div>

        {/* Floating Report button (Waze-style) - Feature 3 */}
        <button
          onClick={() => setReportOpen(true)}
          className="absolute right-3 bottom-3 h-12 px-4 rounded-full bg-status-red text-white shadow-xl flex items-center gap-2 font-bold text-sm active:scale-95 transition"
        >
          <AlertTriangle className="h-5 w-5" />
          Report
        </button>
      </div>

      {/* Live arrivals - Feature 1 */}
      <div className="px-4 mt-4 pb-6">
        <h3 className="text-base font-bold text-brand-deep mb-2">Live Arrivals · KL Sentral</h3>
        <div className="space-y-2">
          {arrivals.map((a) => (
            <button
              key={a.line}
              onClick={() => setSelected(a)}
              className="w-full rounded-2xl border bg-card p-3 flex items-center gap-3 shadow-card active:scale-[0.99] transition text-left"
            >
              <span
                className="h-9 w-9 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                style={{ background: a.color }}
              >
                {a.line}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{a.destination}</p>
                <CapacityBar capacity={a.capacity} showLabel />
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${
                  a.capacity === "high" ? "text-status-red" :
                  a.capacity === "medium" ? "text-status-yellow" : "text-status-green"
                }`}>{a.etaMin}m</p>
                <p className="text-[10px] text-muted-foreground">tap for coach</p>
              </div>
            </button>
          ))}
        </div>

        {reports.length > 0 && (
          <div className="mt-4 rounded-2xl border border-status-red/30 bg-status-red/5 p-3">
            <p className="text-xs font-bold text-status-red flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5" /> Community Alerts ({reports.length})
            </p>
            <ul className="mt-2 space-y-1.5">
              {reports.slice(-3).reverse().map((r) => (
                <li key={r.id} className="text-xs flex justify-between">
                  <span><span className="font-semibold">{r.type}</span> @ {r.station}</span>
                  <span className="text-muted-foreground">{r.minutesAgo}m ago</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <CapacityDialog arrival={selected} onClose={() => setSelected(null)} />
      <ReportSheet open={reportOpen} onOpenChange={setReportOpen} onSubmit={addReport} />
    </div>
  );
}

function RailMapSVG() {
  // Simplified KL transit map silhouette
  return (
    <svg viewBox="0 0 300 380" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="300" height="380" fill="#fafafa" />
      {/* Lines */}
      <path d="M30 40 Q60 60 80 100 T140 200 T260 340" stroke="#dc2626" strokeWidth="3" fill="none" />
      <path d="M280 20 Q260 80 200 140 T140 240 T40 360" stroke="#f59e0b" strokeWidth="3" fill="none" />
      <path d="M40 200 L260 200" stroke="#2563eb" strokeWidth="3" fill="none" />
      <path d="M150 10 L150 370" stroke="#16a34a" strokeWidth="3" fill="none" />
      <path d="M20 100 Q100 130 180 100 T280 80" stroke="#9333ea" strokeWidth="3" fill="none" />
      <path d="M60 300 Q120 280 180 300 T280 260" stroke="#0891b2" strokeWidth="3" fill="none" />
      <path d="M100 50 Q140 150 100 250 T140 360" stroke="#be185d" strokeWidth="3" fill="none" />

      {/* Stations */}
      {[
        [150, 200, "KL Sentral"],
        [140, 100, "Bank Negara"],
        [180, 140, "Masjid Jamek"],
        [200, 80, "PWTC"],
        [80, 180, "Bandar Utama"],
        [220, 250, "Bandar Tasik"],
        [60, 280, "Sunway"],
        [250, 320, "Kajang"],
      ].map(([x, y, name]) => (
        <g key={name as string}>
          <circle cx={x as number} cy={y as number} r="3.5" fill="#fff" stroke="#1f1f1f" strokeWidth="1.5" />
          <text x={(x as number) + 6} y={(y as number) + 3} fontSize="7" fill="#1f1f1f" fontWeight="600">{name}</text>
        </g>
      ))}
    </svg>
  );
}
