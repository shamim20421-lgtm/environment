"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Gavel,
  MapPinned,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PitchPanel } from "@/components/pitch-panel";
import { StatCard } from "@/components/stat-card";
import {
  getHeadlineStats,
  getPriorityAlerts,
  getSourceLabelBn,
  hotspots,
  toBanglaNumber,
} from "@/lib/data";

export default function HomePage() {
  const stats = getHeadlineStats();
  const priorityAlerts = getPriorityAlerts();

  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-[32px] border border-slate-200 bg-gradient-to-br from-slate-950 via-river to-sky-900 p-8 text-white shadow-panel md:p-10">
        <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr] xl:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100">
              <Sparkles className="h-4 w-4" />
              আইসিটি ডিভিশন ফান্ডিং পিচ এমভিপি
            </div>

            <h2 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
              এআই বায়ুদূষণ উৎস নির্ধারণ ও প্রয়োগ প্ল্যাটফর্ম
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200">
              বাংলাদেশের জন্য একটি আধুনিক ডেমো প্ল্যাটফর্ম, যা বায়ুমানের সংকেতকে
              ব্যাখ্যাযোগ্য উৎস নির্ধারণ, হটস্পট অগ্রাধিকার এবং প্রয়োগযোগ্য
              করণীয়তে রূপ দেয়।
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
              >
                আইসিটি ডিভিশন ডেমো
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/map-view"
                className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                মানচিত্র দেখুন
              </Link>
            </div>
          </div>

          <div className="grid gap-4 rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] bg-white/10 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-100">
                  পর্যবেক্ষণাধীন এলাকা
                </p>
                <p className="mt-3 text-4xl font-semibold">
                  {toBanglaNumber(hotspots.length)}
                </p>
                <p className="mt-2 text-sm text-slate-200">
                  ঢাকার বাস্তবসম্মত মক হটস্পট ও এআই-ভিত্তিক উৎস সংকেত
                </p>
              </div>

              <div className="rounded-[24px] bg-white/10 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-100">
                  উচ্চ ঝুঁকির এলাকা
                </p>
                <p className="mt-3 text-4xl font-semibold">
                  {toBanglaNumber(stats.highRiskZones)}
                </p>
                <p className="mt-2 text-sm text-slate-200">
                  সমন্বিত প্রতিক্রিয়া প্রয়োজন এমন অগ্রাধিকার কেস
                </p>
              </div>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-slate-950/30 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-cyan-100">
                কেন গুরুত্বপূর্ণ
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-100">
                মূল্যায়নকারীরা একই প্ল্যাটফর্মে পর্যবেক্ষণ ডেটা, উৎস নির্ধারণ,
                মানচিত্রভিত্তিক হটস্পট এবং প্রয়োগ কার্যপ্রবাহ দেখতে পারবেন।
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="উচ্চ ঝুঁকির এলাকা"
          value={toBanglaNumber(stats.highRiskZones)}
          detail="বর্তমানে তাৎক্ষণিক হস্তক্ষেপ প্রয়োজন এমন এলাকা।"
          icon={ShieldCheck}
        />
        <StatCard
          label="গড় PM2.5"
          value={`${toBanglaNumber(stats.avgPm25)} ug/m3`}
          detail="ঢাকা জুড়ে পর্যবেক্ষণ সেটের গড় ক্ষুদ্র কণার মাত্রা।"
          icon={Bot}
        />
        <StatCard
          label="বাকি পরিদর্শন"
          value={toBanglaNumber(stats.pendingInspections)}
          detail="জেলা পরিদর্শন দলের জন্য প্রস্তুত কেসসমূহ।"
          icon={Gavel}
        />
        <StatCard
          label="প্রধান উৎস"
          value={getSourceLabelBn(stats.dominantSource)}
          detail="সক্রিয় হটস্পটগুলোর মধ্যে সবচেয়ে বেশি চিহ্নিত উৎস।"
          icon={MapPinned}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
            মূল সক্ষমতা
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            একটি বাস্তব সরকার-প্রযুক্তি ডেমোর জন্য প্রস্তুত
          </h3>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              "ইটভাটা, যানবাহন, শিল্পকারখানা ও নির্মাণধুলো উৎসভিত্তিক এআই নির্ধারণ",
              "মানচিত্রের মার্কার থেকে সরাসরি হটস্পট কেস ফাইলে যাওয়া",
              "অগ্রাধিকার সতর্কতা ও আস্থা-নির্ভর প্রয়োগ নির্দেশনা",
              "লোকাল স্টেটভিত্তিক ফিল্টার ও স্ট্যাটাস আপডেটসহ এনফোর্সমেন্ট কিউ",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[24px] border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <PitchPanel
          title="উপস্থাপনার শক্তি"
          points={[
            "কোনো ব্যাকএন্ড ছাড়াই স্থানীয়ভাবে চালানো যায় এমন একটি বিশ্বাসযোগ্য এমভিপি।",
            "বাংলাদেশে এআই কীভাবে দূষণ প্রয়োগ কার্যক্রমকে আরও লক্ষ্যভিত্তিক করতে পারে তা দেখায়।",
            "ভবিষ্যতে সেন্সর, স্যাটেলাইট, মাঠপর্যায়ের পরিদর্শন ও কেস সিস্টেম যুক্ত করার ভিত্তি তৈরি করে।",
          ]}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
            অগ্রাধিকার সতর্কতা
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            জরুরি নজরদারির হটস্পটসমূহ
          </h3>

          <div className="mt-6 space-y-4">
            {priorityAlerts.map((hotspot) => (
              <Link
                key={hotspot.id}
                href={`/hotspots/${hotspot.id}`}
                className="flex flex-col gap-3 rounded-[24px] border border-slate-200 bg-slate-50 p-5 transition hover:border-river md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="text-lg font-semibold text-slate-950">
                    {hotspot.areaName}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {hotspot.location}
                  </p>
                </div>

                <div className="grid gap-3 text-sm sm:grid-cols-3">
                  <div>
                    <p className="text-slate-500">AQI</p>
                    <p className="mt-1 font-semibold text-slate-950">
                      {toBanglaNumber(hotspot.aqi)}
                    </p>
                  </div>

                  <div>
                    <p className="text-slate-500">সম্ভাব্য উৎস</p>
                    <p className="mt-1 font-semibold text-slate-950">
                      {getSourceLabelBn(hotspot.source)}
                    </p>
                  </div>

                  <div>
                    <p className="text-slate-500">প্রবণতা</p>
                    <p className="mt-1 font-semibold text-rose-600">
                      {hotspot.trend}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
            প্ল্যাটফর্ম ভ্রমণ
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            লাইভ ভিউগুলোতে প্রবেশ করুন
          </h3>

          <div className="mt-6 space-y-3">
            {[
              {
                href: "/dashboard",
                label: "ড্যাশবোর্ড",
                detail: "কেপিআই, সতর্কতা, চার্ট ও প্রয়োগ সারাংশ",
              },
              {
                href: "/map-view",
                label: "মানচিত্র ভিউ",
                detail: "মানচিত্রভিত্তিক হটস্পট অনুসন্ধান ও বিস্তারিত",
              },
              {
                href: "/enforcement",
                label: "এনফোর্সমেন্ট প্যানেল",
                detail: "ফিল্টারযোগ্য প্রয়োগ কিউ ও স্ট্যাটাস আপডেট",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between rounded-[22px] border border-slate-200 bg-white px-4 py-4 transition hover:border-river"
              >
                <div>
                  <p className="font-semibold text-slate-950">{item.label}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-river" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}