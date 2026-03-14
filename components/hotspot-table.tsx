import Link from "next/link";
import { Hotspot, getSourceLabelBn, getSourceTone, toBanglaNumber } from "@/lib/data";
import { RiskBadge } from "@/components/risk-badge";

export function HotspotTable({ hotspots }: { hotspots: Hotspot[] }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
            হটস্পট তালিকা
          </p>
          <h3 className="mt-1 text-xl font-semibold text-slate-950">
            বর্তমান পর্যবেক্ষণাধীন এলাকা
          </h3>
        </div>
        <p className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
          {toBanglaNumber(hotspots.length)} টি
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left">
          <thead className="bg-slate-50/80">
            <tr className="text-xs uppercase tracking-[0.24em] text-slate-500">
              <th className="px-5 py-4 font-medium">এলাকা</th>
              <th className="px-5 py-4 font-medium">AQI</th>
              <th className="px-5 py-4 font-medium">PM2.5</th>
              <th className="px-5 py-4 font-medium">ঝুঁকির মাত্রা</th>
              <th className="px-5 py-4 font-medium">সম্ভাব্য উৎস</th>
              <th className="px-5 py-4 font-medium">আস্থা</th>
              <th className="px-5 py-4 font-medium">অ্যাকশন</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {hotspots.map((hotspot) => (
              <tr key={hotspot.id} className="align-top hover:bg-slate-50/70">
                <td className="px-5 py-4">
                  <div>
                    <p className="font-medium text-slate-950">{hotspot.areaName}</p>
                    <p className="mt-1 text-sm text-slate-500">{hotspot.location}</p>
                  </div>
                </td>
                <td className="px-5 py-4 text-sm font-medium text-slate-950">
                  {toBanglaNumber(hotspot.aqi)}
                </td>
                <td className="px-5 py-4 text-sm text-slate-700">
                  {toBanglaNumber(hotspot.pm25)} ug/m3
                </td>
                <td className="px-5 py-4">
                  <RiskBadge riskLevel={hotspot.riskLevel} />
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getSourceTone(
                      hotspot.source
                    )}`}
                  >
                    {getSourceLabelBn(hotspot.source)}
                  </span>
                </td>
                <td className="px-5 py-4 text-sm text-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-20 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-river"
                        style={{ width: `${Math.round(hotspot.sourceConfidence * 100)}%` }}
                      />
                    </div>
                    <span>{toBanglaNumber(Math.round(hotspot.sourceConfidence * 100))}%</span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <Link
                    href={`/hotspots/${hotspot.id}`}
                    className="text-sm font-medium text-river hover:text-sky-700"
                  >
                    বিস্তারিত
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
