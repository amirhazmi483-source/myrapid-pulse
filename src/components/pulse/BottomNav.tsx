import { Compass, QrCode, AlertTriangle, User } from "lucide-react";

export type NavTab = "explore" | "shop" | "report" | "profile";

export function BottomNav({ active, onChange }: { active: NavTab; onChange: (t: NavTab) => void }) {
  const items: { id: NavTab; label: string; Icon: typeof Compass }[] = [
    { id: "explore", label: "Explore", Icon: Compass },
    { id: "shop", label: "Check-In", Icon: QrCode },
    { id: "report", label: "Report", Icon: AlertTriangle },
    { id: "profile", label: "Profile", Icon: User },
  ];
  return (
    <nav className="sticky bottom-0 z-30 border-t bg-background px-2 pt-2 pb-3">
      <div className="grid grid-cols-4">
        {items.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className="flex flex-col items-center gap-0.5"
            >
              <Icon
                className={`h-6 w-6 ${isActive ? "text-brand" : "text-muted-foreground"}`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`text-xs ${isActive ? "text-brand font-bold" : "text-muted-foreground"}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
