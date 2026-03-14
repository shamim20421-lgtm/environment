import Link from "next/link";
import { ArrowRight, BellRing, MapPin, ShieldAlert } from "lucide-react";
import { Hotspot, getSourceLabelBn, toBanglaNumber } from "@/lib/data";
import { RiskBadge } from "@/components/risk-badge";
import { StatusBadge } from "@/components/status-badge";

export function PriorityAlert({ hotspot }: { hotspot: Hotspot }) {
  return (
    <section className="rounded-[28px] border border-rose-200 bg-gradient-to-br from-rose-50 via-white to-amber-50 p-6 shadow-sm">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white">
              <BellRing className="h-3.5 w-3.5" />
              অগ্রাধিকার সতর্কতা
            </span>
            <RiskBadge riskLevel={hotspot.riskLevel} />
            <StatusBadge status={hotspot.enforcementStatus} />
          </div>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 md:text-3xl">
            {hotspot.areaName} এলাকায় তাৎক্ষণিক পদক্ষেপ প্রয়োজন
          </h3>
          <p className="mt-3 flex items-center gap-2 text-sm text-slate-600">
            <MapPin className="h-4 w-4 text-river" />
            {hotspot.location}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-700">
            মডেল বিশ্লেষণ অনুযায়ী <strong>{getSourceLabelBn(hotspot.source)}</strong> প্রধান দূষণ
            উৎস হিসেবে ধরা পড়েছে এবং আস্থার স্কোর{" "}
            <strong>{toBanglaNumber(Math.round(hotspot.sourceConfidence * 100))}%</strong>।
          </p>
        </div>

        <div className="grid gap-3 rounded-[24px] border border-white bg-white/80 p-4 shadow-sm sm:grid-cols-3 lg:min-w-[420px] lg:grid-cols-1">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">AQI</p>
            <p className="mt-2 text-3xl font-semibold text-slate-950">
              {toBanglaNumber(hotspot.aqi)}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">PM2.5</p>
            <p className="mt-2 text-3xl font-semibold text-slate-950">
              {toBanglaNumber(hotspot.pm25)} ug/m3
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
              পরিদর্শনের অবস্থা
            </p>
            <p className="mt-2 text-base font-semibold text-slate-950">
              <StatusBadge status={hotspot.enforcementStatus} />
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white">
          <ShieldAlert className="h-4 w-4 text-cyan-300" />
          করণীয় সক্রিয়
        </div>
        <p className="flex-1 text-sm text-slate-600">{hotspot.recommendedAction}</p>
        <Link
          href={`/hotspots/${hotspot.id}`}
          className="inline-flex items-center gap-2 rounded-full bg-river px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800"
        >
          পূর্ণ বিবরণ
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
