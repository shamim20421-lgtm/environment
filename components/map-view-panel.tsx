"use client";

import dynamic from "next/dynamic";
import { Hotspot } from "@/lib/data";

const DynamicMapPanel = dynamic(
  () => import("@/components/map-panel").then((mod) => mod.MapPanel),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[620px] items-center justify-center rounded-[28px] border border-slate-200 bg-slate-100 text-slate-500">
        ইন্টারঅ্যাকটিভ মানচিত্র লোড হচ্ছে...
      </div>
    )
  }
);

export function MapViewPanel({ hotspots }: { hotspots: Hotspot[] }) {
  return <DynamicMapPanel hotspots={hotspots} />;
}
