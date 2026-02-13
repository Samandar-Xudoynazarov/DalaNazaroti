import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { useMemo, useState } from "react";
import Layout from "@/components/Layout";

const mapContainerStyle: React.CSSProperties = {
  width: "100%",
  height: "520px",
  borderRadius: 16,
};

export default function MapPage() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string;

  const center = useMemo(
    () => ({ lat: 39.925699039770905, lng: 65.19304876729451 }),
    []
  );

  const [markerPos, setMarkerPos] = useState(center);

  // 👇 Map type state
  const [mapType, setMapType] = useState<
    "roadmap" | "satellite" | "hybrid"
  >("satellite");

  if (!apiKey) {
    return (
      <div className="p-6">
        <div className="rounded-2xl border bg-white p-5">
          <div className="text-lg font-semibold">Xarita</div>
          <p className="mt-2 text-sm text-muted-foreground">
            <b>VITE_GOOGLE_MAPS_API_KEY</b> topilmadi. `.env` ga qo‘shib,
            `npm run dev`ni qayta ishga tushir.
          </p>
        </div>
      </div>
    );
  }

  return (
    <Layout title="Map">
      <div className="p-6">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">

          {/* HEADER */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <h1 className="text-lg font-semibold">
                Hududlar bo‘yicha xarita
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Xaritada joy tanlang — marker o‘sha nuqtaga o‘tadi.
              </p>
            </div>

            {/* Coordinates */}
            <div className="rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              {markerPos.lat.toFixed(5)}, {markerPos.lng.toFixed(5)}
            </div>
          </div>

          {/* MAP TYPE BUTTONS */}
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => setMapType("roadmap")}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                mapType === "roadmap"
                  ? "bg-sky-600 text-white"
                  : "bg-sky-50 text-sky-700"
              }`}
            >
              Oddiy
            </button>

            <button
              onClick={() => setMapType("satellite")}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                mapType === "satellite"
                  ? "bg-emerald-600 text-white"
                  : "bg-emerald-50 text-emerald-700"
              }`}
            >
              Sputnik
            </button>

            <button
              onClick={() => setMapType("hybrid")}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                mapType === "hybrid"
                  ? "bg-rose-600 text-white"
                  : "bg-rose-50 text-rose-700"
              }`}
            >
              Hybrid
            </button>
          </div>

          {/* MAP */}
          <div className="mt-5 overflow-hidden rounded-2xl border">
            <LoadScript googleMapsApiKey={apiKey}>
              <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={center}
                zoom={12}
                options={{
                  mapTypeId: mapType,
                  fullscreenControl: false,
                  streetViewControl: false,
                  mapTypeControl: false,
                  clickableIcons: false,
                }}
                onClick={(e) => {
                  if (!e.latLng) return;
                  setMarkerPos({
                    lat: e.latLng.lat(),
                    lng: e.latLng.lng(),
                  });
                }}
              >
                <Marker position={markerPos} />
              </GoogleMap>
            </LoadScript>
          </div>

          {/* INFO BLOCKS */}
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border bg-sky-50 p-3">
              <div className="text-sm font-medium">Maslahat</div>
              <div className="mt-1 text-sm text-slate-600">
                Xaritani zoom qilib, aniq joyni belgilang.
              </div>
            </div>

            <div className="rounded-xl border bg-emerald-50 p-3">
              <div className="text-sm font-medium">Marker</div>
              <div className="mt-1 text-sm text-slate-600">
                Map ustiga bossang marker ko‘chadi.
              </div>
            </div>

            <div className="rounded-xl border bg-rose-50 p-3">
              <div className="text-sm font-medium">API Key</div>
              <div className="mt-1 text-sm text-slate-600">
                Agar map chiqmasa, billing va key restrictionni tekshir.
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
