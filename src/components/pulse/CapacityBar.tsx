import { User } from "lucide-react";
import type { Capacity } from "./types";

const config = {
  low: { color: "bg-status-green", label: "Seats available", icons: 1 },
  medium: { color: "bg-status-yellow", label: "Standing room", icons: 2 },
  high: { color: "bg-status-red", label: "Packed", icons: 3 },
} as const;

export function CapacityBar({ capacity, showLabel = false }: { capacity: Capacity; showLabel?: boolean }) {
  const c = config[capacity];
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[0, 1, 2].map((i) => (
          <User
            key={i}
            className={`h-3 w-3 ${i < c.icons ? "text-foreground" : "text-muted-foreground/30"}`}
            fill="currentColor"
          />
        ))}
      </div>
      <div className={`h-1.5 w-8 rounded-full ${c.color}`} />
      {showLabel && <span className="text-xs text-muted-foreground">{c.label}</span>}
    </div>
  );
}
