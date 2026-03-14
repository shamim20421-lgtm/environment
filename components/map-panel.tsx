"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { Hotspot, getRiskLabelBn, toBanglaNumber } from "@/lib/data";

const icon = L.divIcon({
  className: "custom-hotspot-marker",
  html: `
    <div style="background:#0f4c81;border:4px solid rgba(255,255,255,0.9);width:18px;height:18px;border-radius:9999px;box-shadow:0 10px 25px rgba(15,76,129,0.35)"></div>
  `,
  iconSize: [18, 18],
  iconAnchor: [9, 9]
});

export function MapPanel({ hotspots }: { hotspots: Hotspot[] }) {
  const router = useRouter();

  return (
    <div className="h-[560px] overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
      <MapContainer center={[23.78, 90.39]} zoom={11} scrollWheelZoom className="h-full w-full">
        <TileLayer
          attribution="ওপেনস্ট্রিটম্যাপ অবদানকারীগণ"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {hotspots.map((hotspot) => (
          <Marker
            key={hotspot.id}
            position={[hotspot.latitude, hotspot.longitude]}
            icon={icon}
            eventHandlers={{
              click: () => {
                router.push(`/hotspots/${hotspot.id}`);
              }
            }}
          >
            <Popup>
              <div className="min-w-56 space-y-2">
                <p className="font-semibold text-slate-900">{hotspot.areaName}</p>
                <p className="text-sm text-slate-600">{hotspot.location}</p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-slate-700">
                    AQI {toBanglaNumber(hotspot.aqi)}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-slate-700">
                    PM2.5 {toBanglaNumber(hotspot.pm25)}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-slate-700">
                    {getRiskLabelBn(hotspot.riskLevel)}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  ডেমো ইন্টারঅ্যাকশন: মার্কারে ক্লিক করলে হটস্পটের বিস্তারিত খুলবে।
                </p>
                <Link
                  href={`/hotspots/${hotspot.id}`}
                  className="inline-flex text-sm font-medium text-river"
                >
                  বিস্তারিত খুলুন
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
