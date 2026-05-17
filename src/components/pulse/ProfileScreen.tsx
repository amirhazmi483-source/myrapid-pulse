import { Award, Bell, CreditCard, HelpCircle, LogOut, MapPin, Pin, Settings, Shield, Star } from "lucide-react";

const stats = [
  { label: "Trips", value: "128" },
  { label: "Reports", value: "12" },
  { label: "Points", value: "1,240" },
];

const menu = [
  { Icon: Pin, label: "Saved Routes", hint: "2 pinned" },
  { Icon: CreditCard, label: "Touch 'n Go Cards", hint: "1 linked" },
  { Icon: Bell, label: "Notifications", hint: "On" },
  { Icon: Shield, label: "Privacy & Safety", hint: "" },
  { Icon: Settings, label: "App Settings", hint: "" },
  { Icon: HelpCircle, label: "Help & Support", hint: "" },
];

const badges = [
  { label: "Early Bird", emoji: "🌅" },
  { label: "Eco Hero", emoji: "🌿" },
  { label: "Top Reporter", emoji: "📣" },
  { label: "Rail Master", emoji: "🚆" },
];

export function ProfileScreen() {
  return (
    <div className="mt-4 px-4 pb-6">
      {/* Hero card */}
      <div className="rounded-3xl bg-gradient-to-br from-brand to-brand-glow text-white p-5 shadow-card">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-2xl font-bold border-2 border-white/40">
            AS
          </div>
          <div className="flex-1">
            <p className="text-lg font-bold">Ainur Syamsiah</p>
            <p className="text-xs opacity-90 flex items-center gap-1"><MapPin className="h-3 w-3" /> Shah Alam, Selangor</p>
            <p className="text-[11px] mt-1 inline-flex items-center gap-1 rounded-full bg-accent-yellow/30 px-2 py-0.5">
              <Star className="h-3 w-3" /> Gold Commuter
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-white/15 backdrop-blur py-2 text-center">
              <p className="text-lg font-bold">{s.value}</p>
              <p className="text-[10px] uppercase tracking-wider opacity-90">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Badges */}
      <h3 className="mt-5 text-base font-bold flex items-center gap-2"><Award className="h-4 w-4 text-brand" /> Badges</h3>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {badges.map((b) => (
          <div key={b.label} className="rounded-2xl border bg-card p-3 text-center shadow-card">
            <div className="text-2xl">{b.emoji}</div>
            <p className="text-[10px] font-semibold mt-1 text-brand-deep">{b.label}</p>
          </div>
        ))}
      </div>

      {/* Menu */}
      <div className="mt-5 rounded-2xl border bg-card divide-y shadow-card">
        {menu.map(({ Icon, label, hint }) => (
          <button key={label} className="w-full flex items-center gap-3 px-4 py-3.5 text-left active:bg-muted">
            <div className="h-9 w-9 rounded-full bg-brand/10 flex items-center justify-center">
              <Icon className="h-4 w-4 text-brand" />
            </div>
            <span className="flex-1 text-sm font-semibold">{label}</span>
            {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
          </button>
        ))}
      </div>

      <button className="mt-4 w-full rounded-full border border-status-red/40 text-status-red py-3 font-bold text-sm flex items-center justify-center gap-2">
        <LogOut className="h-4 w-4" /> Sign Out
      </button>

      <p className="mt-4 text-center text-[10px] text-muted-foreground">PULSE v1.0.0 · Made for Klang Valley commuters</p>
    </div>
  );
}
