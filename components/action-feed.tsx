import { ArrowUpRight } from "lucide-react";
import { Hotspot, getSourceLabelBn } from "@/lib/data";
import { RiskBadge } from "@/components/risk-badge";

export function ActionFeed({ hotspots }: { hotspots: Hotspot[] }) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
        সাম্প্রতিক প্রয়োগ নির্দেশনা
      </p>
      <h3 className="mt-2 text-2xl font-semibold tracking-tight">প্রস্তাবিত করণীয়</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">
        বর্তমান ঝুঁকি ও উৎস নির্ধারণের ভিত্তিতে তৈরি দ্রুত প্রয়োগযোগ্য পদক্ষেপসমূহ।
      </p>

      <div className="mt-6 space-y-4">
        {hotspots.map((hotspot) => (
          <div
            key={hotspot.id}
            className="rounded-3xl border border-white/10 bg-white/5 p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-medium">{hotspot.areaName}</p>
                <RiskBadge riskLevel={hotspot.riskLevel} />
              </div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cyan-200">
                {getSourceLabelBn(hotspot.source)}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {hotspot.recommendedAction}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
