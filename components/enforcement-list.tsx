import Link from "next/link";
import {
  EnforcementStatus,
  Hotspot,
  getSourceLabelBn,
  getSourceTone,
  toBanglaNumber
} from "@/lib/data";
import { RiskBadge } from "@/components/risk-badge";
import { StatusBadge } from "@/components/status-badge";

type EnforcementListProps = {
  hotspots: Array<Hotspot & { currentStatus: EnforcementStatus }>;
  onStartInspection: (id: string) => void;
  onResolve: (id: string) => void;
};

export function EnforcementList({
  hotspots,
  onResolve,
  onStartInspection
}: EnforcementListProps) {
  if (hotspots.length === 0) {
    return (
      <div className="rounded-[28px] border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
          কোনো রেকর্ড নেই
        </p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
          নির্বাচিত ফিল্টারে কোনো হটস্পট পাওয়া যায়নি
        </h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          অন্য ফিল্টার বেছে নিয়ে প্রয়োগ কার্যপ্রবাহ চালিয়ে যান।
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {hotspots.map((hotspot) => (
        <article
          key={hotspot.id}
          className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-semibold text-slate-950">{hotspot.areaName}</h3>
                <RiskBadge riskLevel={hotspot.riskLevel} />
                <StatusBadge status={hotspot.currentStatus} />
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getSourceTone(
                    hotspot.source
                  )}`}
                >
                  {getSourceLabelBn(hotspot.source)}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-500">{hotspot.location}</p>
              <p className="mt-4 text-sm leading-7 text-slate-700">
                {hotspot.recommendedAction}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onStartInspection(hotspot.id)}
                  className="rounded-full bg-river px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800"
                >
                  ইনস্পেকশন শুরু
                </button>
                <button
                  type="button"
                  onClick={() => onResolve(hotspot.id)}
                  className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  সমাধান হয়েছে
                </button>
                <Link
                  href={`/hotspots/${hotspot.id}`}
                  className="inline-flex items-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-river hover:border-river"
                >
                  বিস্তারিত দেখুন
                </Link>
              </div>
            </div>

            <div className="grid min-w-full gap-3 rounded-3xl bg-slate-50 p-4 text-sm sm:grid-cols-2 lg:min-w-[320px]">
              <div>
                <p className="text-slate-500">উৎসের আস্থার স্কোর</p>
                <p className="mt-1 font-semibold text-slate-950">
                  {toBanglaNumber(Math.round(hotspot.sourceConfidence * 100))}%
                </p>
              </div>
              <div>
                <p className="text-slate-500">পরিদর্শনের অবস্থা</p>
                <p className="mt-1 font-semibold text-slate-950">
                  <StatusBadge status={hotspot.currentStatus} />
                </p>
              </div>
              <div>
                <p className="text-slate-500">AQI</p>
                <p className="mt-1 font-semibold text-slate-950">
                  {toBanglaNumber(hotspot.aqi)}
                </p>
              </div>
              <div>
                <p className="text-slate-500">PM2.5</p>
                <p className="mt-1 font-semibold text-slate-950">
                  {toBanglaNumber(hotspot.pm25)} ug/m3
                </p>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
