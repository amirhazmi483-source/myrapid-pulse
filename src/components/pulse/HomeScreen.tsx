import { useState } from "react";
import { Search, MapPin, ChevronRight, Info, CreditCard, Pin, Bus } from "lucide-react";
import { TngScanDialog } from "./TngScanDialog";
import { CapacityBar } from "./CapacityBar";
import { GoogleMapView } from "./GoogleMapView";

const exploreItems = [
  { label: "My50 Pass", img: "https://images.unsplash.com/photo-1556122071-e404eaedb77f?w=200&h=200&fit=crop" },
  { label: "Kembara", img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=200&h=200&fit=crop" },
  { label: "Rapid KL", img: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=200&h=200&fit=crop" },
  { label: "Park", img: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=200&h=200&fit=crop" },
  { label: "Events", img: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=200&h=200&fit=crop" },
];

export function HomeScreen() {
  const [tngOpen, setTngOpen] = useState(false);

  return (
    <div className="px-4 pb-6 mt-4" style={{ minHeight: "100vh" }}>
      {/* Search */}
      <div className="rounded-full bg-card shadow-card border flex items-center gap-2 px-3 py-2 relative z-10">
        <Search className="h-5 w-5 text-muted-foreground" />
        <span className="text-muted-foreground text-base">Plan Your Journey</span>
      </div>

      {/* Pinned Route Card - Feature 4 */}
      <div className="mt-4 rounded-3xl bg-gradient-to-br from-brand to-brand-glow p-4 text-white shadow-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Pin className="h-4 w-4 fill-white" />
            <span className="text-xs uppercase tracking-wider opacity-90">Pinned Route</span>
          </div>
          <button className="text-[11px] underline opacity-90">Edit</button>
        </div>
        <h3 className="text-lg font-bold mt-1">Home → UiTM Shah Alam</h3>
        <div className="mt-3 rounded-2xl bg-white/15 backdrop-blur p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="rounded-md border border-white/40 px-1.5 py-0.5 text-xs font-bold">750</span>
              <Bus className="h-4 w-4" />
              <span className="text-sm font-semibold">Hab Sekysen 2 → Hab Pasar...</span>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-2xl font-bold">5 min</span>
            <CapacityBar capacity="low" />
          </div>
          <p className="text-[11px] opacity-90 mt-1">Walk 4 min to SA41 Unisel · Total 38 min</p>
        </div>
      </div>

      {/* TnG Balance - Feature 2 */}
      <button
        onClick={() => setTngOpen(true)}
        className="mt-3 w-full rounded-2xl bg-card border shadow-card p-4 flex items-center gap-3 active:scale-[0.98] transition"
      >
        <div className="rounded-xl bg-accent-yellow/20 p-2.5">
          <CreditCard className="h-6 w-6 text-brand-deep" />
        </div>
        <div className="flex-1 text-left">
          <p className="text-sm font-bold text-brand-deep">Check TnG Balance</p>
          <p className="text-xs text-muted-foreground">Tap to scan your physical card</p>
        </div>
        <span className="text-[10px] font-bold uppercase rounded-full bg-status-green/15 text-status-green px-2 py-1">NFC</span>
      </button>

      {/* Map preview - Google Maps */}
      <div className="mt-4">
        <GoogleMapView height={160} className="rounded-2xl" />
      </div>

      {/* Explore More */}
      <h3 className="mt-5 text-lg font-bold text-foreground">Explore More</h3>
      <div className="mt-3 grid grid-cols-5 gap-2">
        {exploreItems.map((t) => (
          <button key={t.label} className="aspect-square rounded-2xl overflow-hidden border shadow-card relative active:scale-95 transition">
            <img src={t.img} alt={t.label} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <span className="absolute bottom-1 left-0 right-0 text-[9px] font-bold text-white text-center leading-tight px-0.5">
              {t.label}
            </span>
          </button>
        ))}
      </div>

      {/* Nearby Stations */}
      <div className="mt-5 flex items-center justify-between">
        <h3 className="text-lg font-bold">Nearby Stations</h3>
        <Info className="h-5 w-5 text-brand" />
      </div>
      <div className="mt-3 rounded-2xl border bg-card p-4 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold">SA41 Unisel (Opp)</p>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-3">
              <span className="flex items-center gap-1"><Bus className="h-3 w-3" /> Bus stop</span>
              <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> 12 min walk</span>
            </p>
          </div>
          <button className="h-8 w-8 rounded-full border flex items-center justify-center">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-3 border-t pt-3 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="rounded-md border border-accent-yellow px-1.5 py-0.5 text-xs font-bold">750</span>
                <Bus className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
              <p className="text-sm font-semibold mt-1">Hab Sekysen 2 — Hab Pasar...</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-status-yellow">30 min</p>
              <p className="text-[10px] text-muted-foreground">1 hr 56 min</p>
              <CapacityBar capacity="high" />
            </div>
          </div>
          <div className="flex items-center justify-between border-t pt-3">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="rounded-md border border-accent-yellow px-1.5 py-0.5 text-xs font-bold">753</span>
                <Bus className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
              <p className="text-sm font-semibold mt-1">Hentian Bandar Shah Alam — UiTM Punc...</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-status-green">10 min</p>
              <p className="text-[10px] text-muted-foreground">--</p>
              <CapacityBar capacity="low" />
            </div>
          </div>
        </div>
      </div>

      <TngScanDialog open={tngOpen} onOpenChange={setTngOpen} />
    </div>
  );
}
