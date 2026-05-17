import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/pulse/Header";
import { BottomNav, type NavTab } from "@/components/pulse/BottomNav";
import { HomeScreen } from "@/components/pulse/HomeScreen";
import { RailMapScreen } from "@/components/pulse/RailMapScreen";
import { BusTrackerScreen } from "@/components/pulse/BusTrackerScreen";
import { QrCheckInScreen } from "@/components/pulse/QrCheckInScreen";
import { ReportScreen } from "@/components/pulse/ReportScreen";
import { ProfileScreen } from "@/components/pulse/ProfileScreen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PULSE — Smart Transit for KL" },
      { name: "description", content: "Live bus & rail capacity, NFC TnG balance, community alerts and one-tap commute for Klang Valley." },
    ],
  }),
  component: Index,
});

type View = "home" | "rail" | "bus";

function Index() {
  const [nav, setNav] = useState<NavTab>("explore");
  const [view, setView] = useState<View>("home");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header
        activeTab={view === "rail" ? "rail" : view === "bus" ? "bus" : null}
        onTabChange={(t) => { setNav("explore"); setView(t === "rail" ? "rail" : "bus"); }}
      />
      <main className="flex-1">
        {nav === "explore" && view === "home" && <HomeScreen />}
        {nav === "explore" && view === "rail" && <RailMapScreen />}
        {nav === "explore" && view === "bus" && <BusTrackerScreen />}
        {nav === "shop" && <QrCheckInScreen />}
        {nav === "report" && <ReportScreen />}
        {nav === "profile" && <ProfileScreen />}

        {nav === "explore" && view !== "home" && (
          <div className="px-4 mt-2">
            <button onClick={() => setView("home")} className="text-xs text-brand font-semibold underline">
              ← Back to Home
            </button>
          </div>
        )}
      </main>
      <BottomNav active={nav} onChange={(t) => { setNav(t); if (t === "explore") setView("home"); }} />
    </div>
  );
}
