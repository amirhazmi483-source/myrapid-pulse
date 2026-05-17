import { useEffect, useRef, useState } from "react";
import { MapPin, KeyRound } from "lucide-react";

/**
 * Google Maps embed with mock image fallback.
 *
 * 🔑 INSERT YOUR GOOGLE MAPS API KEY HERE:
 *    Replace the empty string below with your key, OR let the user paste one
 *    at runtime (stored in localStorage as `pulse.gmaps.key`).
 *
 *    Get a key: https://console.cloud.google.com/google/maps-apis/credentials
 */
const HARDCODED_API_KEY = ""; // <-- put "AIza..." here if you want to ship with a key

// Local mock map asset
const MOCK_MAP_IMAGE = new URL("./map-mock.svg", import.meta.url).href;

export function GoogleMapView({
  center = "3.0738,101.5183", // UiTM Shah Alam
  zoom = 14,
  className = "",
  height = 380,
}: {
  center?: string;
  zoom?: number;
  className?: string;
  height?: number;
}) {
  const [key, setKey] = useState<string>(
    () => HARDCODED_API_KEY || (typeof window !== "undefined" ? localStorage.getItem("pulse.gmaps.key") || "" : "")
  );
  const [draft, setDraft] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (key) localStorage.setItem("pulse.gmaps.key", key);
  }, [key]);

  if (!key) {
    return (
      <div
        className={`relative rounded-2xl border bg-muted flex flex-col items-center justify-center text-center p-5 gap-3 ${className}`}
        style={{ height }}
      >
        <KeyRound className="h-8 w-8 text-brand" />
        <div>
          <p className="text-sm font-bold text-brand-deep">Add your Google Maps API key</p>
          <p className="text-xs text-muted-foreground mt-1">
            Paste it once — saved locally on this device.
          </p>
        </div>
        <div className="flex w-full max-w-xs gap-2">
          <input
            ref={ref}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="AIzaSy..."
            className="flex-1 rounded-full border bg-background px-3 py-2 text-xs"
          />
          <button
            onClick={() => draft.trim() && setKey(draft.trim())}
            className="rounded-full bg-brand text-white text-xs font-bold px-3 py-2"
          >
            Save
          </button>
        </div>
        <p className="text-[10px] text-muted-foreground">
          Or hardcode it in <code>src/components/pulse/GoogleMapView.tsx</code>
        </p>
      </div>
    );
  }

  const src = `https://www.google.com/maps/embed/v1/view?key=${key}&center=${center}&zoom=${zoom}&maptype=roadmap`;

  return (
    <div className={`relative rounded-2xl overflow-hidden border ${className}`} style={{ height }}>
      <img
        src={MOCK_MAP_IMAGE}
        alt="PULSE Mock Map"
        className="w-full h-full object-cover"
      />
      <button
        onClick={() => {
          localStorage.removeItem("pulse.gmaps.key");
          setKey("");
        }}
        className="absolute top-2 right-2 rounded-full bg-white/90 backdrop-blur px-2 py-1 text-[10px] font-semibold text-brand-deep shadow"
        title="Change API key"
      >
        <MapPin className="h-3 w-3 inline -mt-0.5" /> Change key
      </button>
    </div>
  );
}
