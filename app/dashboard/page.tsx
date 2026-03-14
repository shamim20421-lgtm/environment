"use client";

import { useState } from "react";
import { ShieldCheck, Bot, Gavel, MapPinned } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { PitchPanel } from "@/components/pitch-panel";
import { LiveAiBriefingPanel } from "@/components/live-ai-briefing-panel";
import {
  getHeadlineStats,
  getPriorityAlerts,
  getSourceLabelBn,
  toBanglaNumber,
} from "@/lib/data";

export default function DashboardPage() {
  const stats = getHeadlineStats();
  const alerts = getPriorityAlerts();

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="ড্যাশবোর্ড"
        title="জাতীয় বায়ুদূষণ পর্যবেক্ষণ"
        description="এআই সহায়তায় দূষণ উৎস শনাক্তকরণ, হটস্পট বিশ্লেষণ এবং প্রয়োগ কার্যক্রমের সমন্বিত দৃশ্য।"
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="উচ্চ ঝুঁকির এলাকা"
          value={toBanglaNumber(stats.highRiskZones)}
          detail="অবিলম্বে হস্তক্ষেপ প্রয়োজন এমন হটস্পট।"
          icon={ShieldCheck}
        />
        <StatCard
          label="গড় PM2.5"
          value={`${toBanglaNumber(stats.avgPm25)} ug/m3`}
          detail="ঢাকার গড় সূক্ষ্ম কণার মাত্রা।"
          icon={Bot}
        />
        <StatCard
          label="বাকি পরিদর্শন"
          value={toBanglaNumber(stats.pendingInspections)}
          detail="পরিদর্শন দলের জন্য অপেক্ষমাণ কেস।"
          icon={Gavel}
        />
        <StatCard
          label="প্রধান উৎস"
          value={getSourceLabelBn(stats.dominantSource)}
          detail="সবচেয়ে বেশি শনাক্ত দূষণ উৎস।"
          icon={MapPinned}
        />
      </section>

      <LiveAiBriefingPanel />

      <AiSourceDetectionPanel />

      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
          অগ্রাধিকার সতর্কতা
        </p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
          উচ্চ ঝুঁকির হটস্পট
        </h3>

        <div className="mt-6 space-y-4">
          {alerts.map((hotspot) => (
            <div
              key={hotspot.id}
              className="rounded-[24px] border border-slate-200 bg-slate-50 p-5"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-950">
                    {hotspot.areaName}
                  </p>
                  <p className="text-sm text-slate-500">{hotspot.location}</p>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-slate-500">AQI</p>
                    <p className="font-semibold text-slate-950">
                      {toBanglaNumber(hotspot.aqi)}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">উৎস</p>
                    <p className="font-semibold text-slate-950">
                      {getSourceLabelBn(hotspot.source)}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">প্রবণতা</p>
                    <p className="font-semibold text-rose-600">
                      {hotspot.trend}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PitchPanel
        title="প্ল্যাটফর্মের শক্তি"
        points={[
          "এআই সহায়তায় দূষণ উৎসের সম্ভাব্য অনুমান।",
          "হটস্পট ভিত্তিক অগ্রাধিকার নির্ধারণ।",
          "মাঠ পর্যায়ের পরিদর্শন পরিকল্পনায় সহায়তা।",
        ]}
      />
    </div>
  );
}

function AiSourceDetectionPanel() {
  const [zone, setZone] = useState("মিরপুর");

  const zones = {
    মিরপুর: {
      source: "ইটভাটা",
      confidence: 84,
      trend: "উর্ধ্বমুখী",
      signals: [
        "PM2.5 মাত্রা ধারাবাহিকভাবে উচ্চ",
        "নিকটবর্তী ইটভাটা ক্লাস্টার শনাক্ত",
        "বায়ুপ্রবাহ উৎসের সাথে সামঞ্জস্যপূর্ণ",
      ],
      action: "নিকটবর্তী ইটভাটা এলাকা পরিদর্শন করুন",
    },
    তেজগাঁও: {
      source: "শিল্পকারখানা",
      confidence: 79,
      trend: "স্থিতিশীল",
      signals: [
        "শিল্প এলাকা নিকটবর্তী",
        "ধোঁয়া নির্গমন প্যাটার্ন সন্দেহজনক",
        "ঐতিহাসিক দূষণ রেকর্ড মিল রয়েছে",
      ],
      action: "কারখানা নির্গমন পরিদর্শন প্রয়োজন",
    },
    যাত্রাবাড়ী: {
      source: "যানবাহন",
      confidence: 73,
      trend: "উর্ধ্বমুখী",
      signals: [
        "উচ্চ ট্রাফিক ঘনত্ব",
        "ডিজেল যানবাহনের উপস্থিতি",
        "পিক আওয়ারে AQI বৃদ্ধি",
      ],
      action: "ট্রাফিক ও ধোঁয়া নির্গমন পরীক্ষা করুন",
    },
  };

  const item = zones[zone as keyof typeof zones];

  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
            এআই উৎস নির্ধারণ
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">
            সিমুলেটেড এআই বিশ্লেষণ
          </h3>
        </div>

        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
AI Model Simulation
</span>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        {Object.keys(zones).map((z) => (
          <button
            key={z}
            type="button"
            onClick={() => setZone(z)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              zone === z
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {z}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">সম্ভাব্য উৎস</p>
          <p className="mt-2 text-xl font-semibold text-slate-950">
            {item.source}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">আস্থা স্কোর</p>
          <p className="mt-2 text-xl font-semibold text-slate-950">
            {toBanglaNumber(item.confidence)}%
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">অবস্থা</p>
          <p className="mt-2 text-xl font-semibold text-rose-600">
            {item.trend}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-slate-50 p-4">
        <p className="font-semibold text-slate-950">সহায়ক সংকেত</p>
        <ul className="mt-2 space-y-1 text-sm text-slate-600">
          {item.signals.map((s) => (
            <li key={s}>• {s}</li>
          ))}
        </ul>
      </div>

      <div className="mt-4 rounded-xl bg-blue-50 p-4">
        <p className="font-semibold text-blue-900">এআই সুপারিশ</p>
        <p className="mt-1 text-sm text-blue-800">{item.action}</p>
      </div>
    </section>
  );
}