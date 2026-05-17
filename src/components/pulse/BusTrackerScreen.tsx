import { useState } from "react";
import { Search, ChevronLeft, Bus } from "lucide-react";
import { CapacityBar } from "./CapacityBar";
import type { Capacity } from "./types";

const tabs = ["BUS", "BRT"] as const;

const routes: { id: string; name: string; capacity: Capacity; etaMin: number }[] = [
  { id: "151", name: "Bandar Baru Selayang ~ Hab Lebuh Pudu", capacity: "low", etaMin: 8 },
  { id: "170", name: "Hab Wira Damai ~ SOGO KL", capacity: "medium", etaMin: 4 },
  { id: "171", name: "Hab Wira Damai ~ Lebuh Ampang via Sentul", capacity: "high", etaMin: 12 },
  { id: "173", name: "Taman Jasa Utama ~ Lebuh Ampang", capacity: "low", etaMin: 18 },
  { id: "180", name: "Taman Dato' Senu ~ Hab Pasar Seni", capacity: "medium", etaMin: 6 },
  { id: "190", name: "Desa Sri Hartamas ~ Lin Ho Jln Lekiu", capacity: "low", etaMin: 22 },
  { id: "200", name: "UIA Gombak ~ SOGO KL", capacity: "high", etaMin: 3 },
  { id: "201", name: "Batu 12 Gombak – SOGO KL", capacity: "low", etaMin: 15 },
  { id: "202", name: "Hub Wira Damai ~ Lebuh Ampang via Gombak", capacity: "medium", etaMin: 9 },
];

export function BusTrackerScreen() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("BUS");

  return (
    <div className="mt-4">
      <div className="mx-4 rounded-full bg-card shadow-card border flex items-center gap-3 px-2 py-2.5">
        <button className="h-9 w-9 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="h-5 w-5 text-brand" />
        </button>
        <Search className="h-5 w-5 text-muted-foreground" />
        <span className="text-muted-foreground text-base">Bus station or line</span>
      </div>

      <div className="mt-4 px-4 flex items-center gap-5">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex items-center gap-2 text-base font-bold ${tab === t ? "text-brand" : "text-foreground/70"}`}
          >
            {tab === t && (
              <span className="h-5 w-5 rounded-full bg-brand text-white text-xs leading-5 text-center">✓</span>
            )}
            <Bus className={`h-5 w-5 ${tab === t ? "text-brand" : "text-foreground/50"}`} />
            {t}
          </button>
        ))}
      </div>

      <div className="mt-3 px-4 pb-6">
        <ul className="divide-y border-y">
          {routes.map((r) => (
            <li key={r.id} className="flex items-center gap-3 py-3.5">
              <span className="shrink-0 rounded-md border-2 border-accent-yellow px-2 py-1 text-sm font-bold flex items-center gap-1">
                {r.id} <Bus className="h-3 w-3" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold leading-snug">{r.name}</p>
                <div className="mt-1 flex items-center gap-3">
                  <CapacityBar capacity={r.capacity} />
                  <span className={`text-xs font-bold ${
                    r.capacity === "high" ? "text-status-red" :
                    r.capacity === "medium" ? "text-status-yellow" : "text-status-green"
                  }`}>
                    {r.etaMin} min
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
