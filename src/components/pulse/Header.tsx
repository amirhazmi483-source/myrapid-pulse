import { Headphones, Bell } from "lucide-react";

type TopTab = "bus" | "rail" | null;

export function Header({
  activeTab,
  onTabChange,
}: {
  activeTab: TopTab;
  onTabChange: (t: "bus" | "rail") => void;
}) {
  return (
    <div className="relative pt-1 pb-2" style={{ background: "var(--gradient-header)" }}>
      <div className="flex items-center justify-between px-5">
        <div className="flex items-center gap-4 text-white">
          <Headphones className="h-6 w-6" strokeWidth={2.2} />
          <Bell className="h-6 w-6" strokeWidth={2.2} />
        </div>
        <div className="relative flex items-center rounded-full bg-white/15 backdrop-blur p-1 gap-1">
          <span className="rounded-full bg-status-green px-2 py-0.5 text-[10px] font-bold text-white">
            ● Live
          </span>
          <button
            onClick={() => onTabChange("bus")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold transition ${
              activeTab === "bus" ? "bg-white text-brand-deep" : "text-white"
            }`}
          >
            🚌 Bus
          </button>
          <button
            onClick={() => onTabChange("rail")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold transition ${
              activeTab === "rail" ? "bg-white text-brand-deep" : "text-white"
            }`}
          >
            🚆 Rail
          </button>
        </div>
        <div className="w-6" />
      </div>
    </div>
  );
}
