import Link from "next/link";
import { MapViewPanel } from "@/components/map-view-panel";
import { PageHeader } from "@/components/page-header";
import { PitchPanel } from "@/components/pitch-panel";
import { RiskBadge } from "@/components/risk-badge";
import { getSourceLabelBn, hotspots, toBanglaNumber } from "@/lib/data";

export default function MapViewPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="মানচিত্র ভিউ"
        title="ঢাকার হটস্পট মানচিত্র"
        description="শহরভিত্তিক ভিউ থেকে সরাসরি হটস্পটের প্রমাণভিত্তিক বিস্তারিত পাতায় যান। মার্কার ও লোকেশন কার্ড দুটোই রাউটিংসহ কাজ করে।"
      />

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div className="overflow-hidden rounded-[30px] border border-slate-200 bg-white p-3 shadow-sm">
            <MapViewPanel hotspots={hotspots} />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
                মানচিত্র ইন্টারঅ্যাকশন
              </p>
              <p className="mt-3 text-2xl font-semibold text-slate-950">১ ক্লিক</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                মার্কার নির্বাচন থেকে সরাসরি বিস্তারিত কেস ফাইলে যাওয়া যায়।
              </p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
                মানচিত্রভুক্ত এলাকা
              </p>
              <p className="mt-3 text-2xl font-semibold text-slate-950">
                {toBanglaNumber(hotspots.length)}
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                ঢাকার বিভিন্ন এলাকার বাস্তবসম্মত মক হটস্পট।
              </p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
                ডেমোর সুবিধা
              </p>
              <p className="mt-3 text-2xl font-semibold text-slate-950">স্পষ্ট গল্প</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                এআই বিশ্লেষণ কীভাবে মাঠপর্যায়ের সিদ্ধান্তে সহায়তা করে তা দেখায়।
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {hotspots.slice(0, 8).map((hotspot) => (
            <Link
              key={hotspot.id}
              href={`/hotspots/${hotspot.id}`}
              className="block rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:border-river"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-slate-950">{hotspot.areaName}</h3>
                  <p className="mt-1 text-sm text-slate-500">{hotspot.location}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 px-3 py-2 text-right">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">AQI</p>
                  <p className="text-lg font-semibold text-slate-950">
                    {toBanglaNumber(hotspot.aqi)}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <RiskBadge riskLevel={hotspot.riskLevel} />
                <span className="text-sm font-medium text-slate-600">{hotspot.trend}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-slate-500">PM2.5</p>
                  <p className="mt-1 font-semibold text-slate-950">
                    {toBanglaNumber(hotspot.pm25)} ug/m3
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-slate-500">সম্ভাব্য উৎস</p>
                  <p className="mt-1 font-semibold text-slate-950">
                    {getSourceLabelBn(hotspot.source)}
                  </p>
                </div>
              </div>
              <span className="mt-4 inline-flex text-sm font-semibold text-river">
                হটস্পটের বিস্তারিত দেখুন
              </span>
            </Link>
          ))}

          <PitchPanel
            title="মানচিত্রটি কেন গুরুত্বপূর্ণ"
            points={[
              "এআই বিশ্লেষণকে নীতিনির্ধারক ও মূল্যায়নকারীদের জন্য সহজবোধ্য অপারেশনাল ছবিতে রূপ দেয়।",
              "একটি শক্তিশালী ডেমো মুহূর্ত তৈরি করে: মার্কার থেকে সরাসরি কেস ফাইলে প্রবেশ।",
              "ভবিষ্যতে জেলা ও জাতীয় পর্যায়ের পরিষ্কার বায়ু পর্যবেক্ষণ নেটওয়ার্কে সম্প্রসারণের সম্ভাবনা দেখায়।"
            ]}
          />
        </div>
      </section>
    </div>
  );
}
