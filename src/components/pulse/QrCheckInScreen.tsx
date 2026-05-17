import { useEffect, useRef, useState } from "react";
import { Camera, CheckCircle2, MapPin, ScanLine, X } from "lucide-react";

type CheckIn = { station: string; at: string };

const SAMPLE_STATIONS = [
  "KL Sentral",
  "Masjid Jamek",
  "UiTM Shah Alam",
  "Hab Pasar Seni",
  "Bandar Tasik Selatan",
];

export function QrCheckInScreen() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastCheckin, setLastCheckin] = useState<CheckIn | null>(null);
  const [history, setHistory] = useState<CheckIn[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem("pulse.checkins") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("pulse.checkins", JSON.stringify(history));
  }, [history]);

  async function startCamera() {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setStreaming(true);
      }
    } catch (e: any) {
      setError(e?.message || "Camera permission denied");
    }
  }

  function stopCamera() {
    const v = videoRef.current;
    const stream = v?.srcObject as MediaStream | null;
    stream?.getTracks().forEach((t) => t.stop());
    if (v) v.srcObject = null;
    setStreaming(false);
  }

  function simulateScan() {
    const station = SAMPLE_STATIONS[Math.floor(Math.random() * SAMPLE_STATIONS.length)];
    const entry: CheckIn = { station, at: new Date().toLocaleString() };
    setLastCheckin(entry);
    setHistory((h) => [entry, ...h].slice(0, 20));
    stopCamera();
  }

  useEffect(() => () => stopCamera(), []);

  return (
    <div className="mt-4 px-4 pb-6">
      <div className="rounded-3xl bg-gradient-to-br from-brand to-brand-glow text-white p-5 shadow-card">
        <div className="flex items-center gap-2">
          <ScanLine className="h-5 w-5" />
          <h2 className="text-lg font-bold">Station Check-In</h2>
        </div>
        <p className="text-xs opacity-90 mt-1">Scan the QR code at any station to log your visit and earn PULSE points.</p>
      </div>

      <div className="mt-4 rounded-2xl overflow-hidden border bg-black relative" style={{ aspectRatio: "1/1" }}>
        {streaming ? (
          <>
            <video ref={videoRef} className="w-full h-full object-cover" playsInline muted />
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="w-2/3 aspect-square border-2 border-white/80 rounded-2xl relative">
                <span className="absolute -top-0.5 -left-0.5 w-6 h-6 border-t-4 border-l-4 border-accent-yellow rounded-tl-2xl" />
                <span className="absolute -top-0.5 -right-0.5 w-6 h-6 border-t-4 border-r-4 border-accent-yellow rounded-tr-2xl" />
                <span className="absolute -bottom-0.5 -left-0.5 w-6 h-6 border-b-4 border-l-4 border-accent-yellow rounded-bl-2xl" />
                <span className="absolute -bottom-0.5 -right-0.5 w-6 h-6 border-b-4 border-r-4 border-accent-yellow rounded-br-2xl" />
                <div className="absolute left-2 right-2 top-1/2 h-0.5 bg-status-green animate-pulse" />
              </div>
            </div>
            <button onClick={stopCamera} className="absolute top-3 right-3 h-9 w-9 rounded-full bg-white/90 flex items-center justify-center">
              <X className="h-5 w-5 text-brand-deep" />
            </button>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white/80 gap-3">
            <Camera className="h-12 w-12" />
            <p className="text-sm">Camera is off</p>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-2 text-xs text-status-red text-center">{error}</p>
      )}

      <div className="mt-3 grid grid-cols-2 gap-2">
        {!streaming ? (
          <button
            onClick={startCamera}
            className="col-span-2 rounded-full bg-brand text-white py-3 font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition"
          >
            <Camera className="h-4 w-4" /> Open Camera
          </button>
        ) : (
          <button
            onClick={simulateScan}
            className="col-span-2 rounded-full bg-status-green text-white py-3 font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition"
          >
            <CheckCircle2 className="h-4 w-4" /> Confirm Scan
          </button>
        )}
      </div>

      {lastCheckin && (
        <div className="mt-4 rounded-2xl border border-status-green/40 bg-status-green/10 p-4 flex items-center gap-3">
          <CheckCircle2 className="h-8 w-8 text-status-green" />
          <div>
            <p className="text-sm font-bold text-brand-deep">Checked in!</p>
            <p className="text-xs text-muted-foreground">{lastCheckin.station} · {lastCheckin.at}</p>
          </div>
        </div>
      )}

      <h3 className="mt-6 text-base font-bold text-brand-deep">Recent Check-ins</h3>
      {history.length === 0 ? (
        <p className="text-xs text-muted-foreground mt-2">No check-ins yet. Scan a station QR to get started.</p>
      ) : (
        <ul className="mt-2 rounded-2xl border bg-card divide-y">
          {history.map((h, i) => (
            <li key={i} className="flex items-center gap-3 px-4 py-3">
              <MapPin className="h-4 w-4 text-brand" />
              <div className="flex-1">
                <p className="text-sm font-semibold">{h.station}</p>
                <p className="text-[11px] text-muted-foreground">{h.at}</p>
              </div>
              <span className="text-[10px] font-bold rounded-full bg-accent-yellow/30 text-brand-deep px-2 py-0.5">+10 pts</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
