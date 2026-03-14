"use client";

import { useEffect, useState } from "react";
import { Bot, Radar, Sparkles } from "lucide-react";

const briefings = [
  {
    title: "এআই সারসংক্ষেপ: মিরপুর",
    status: "উচ্চ ঝুঁকি",
    source: "ইটভাটা",
    confidence: "৮৪%",
    message:
      "PM2.5 প্রবণতা, নিকটবর্তী ইটভাটা ক্লাস্টার এবং বায়ুপ্রবাহের দিক বিশ্লেষণ করে এই এলাকাকে অগ্রাধিকার কেস হিসেবে চিহ্নিত করা হয়েছে।",
  },
  {
    title: "এআই সারসংক্ষেপ: তেজগাঁও",
    status: "মাঝারি থেকে উচ্চ ঝুঁকি",
    source: "শিল্পকারখানা",
    confidence: "৭৯%",
    message:
      "ঐতিহাসিক নির্গমন প্যাটার্ন এবং শিল্প এলাকার ঘনত্ব বিবেচনায় এই এলাকাকে শিল্পভিত্তিক দূষণ উৎস হিসেবে চিহ্নিত করা হয়েছে।",
  },
  {
    title: "এআই সারসংক্ষেপ: যাত্রাবাড়ী",
    status: "মাঝারি ঝুঁকি",
    source: "যানবাহন",
    confidence: "৭৩%",
    message:
      "ট্রাফিক ঘনত্ব, ডিজেল ধোঁয়া এবং পিক আওয়ার AQI বৃদ্ধির ভিত্তিতে যানবাহন-নির্ভর দূষণ সম্ভাবনা নির্দেশ করা হচ্ছে।",
  },
];

export function LiveAiBriefingPanel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % briefings.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const active = briefings[activeIndex];

  return (
    <section className="rounded-[28px] border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
            <Radar className="h-4 w-4" />
            Live AI Briefing
          </div>

          <h3 className="mt-3 text-2xl font-semibold tracking-tight">
            তাৎক্ষণিক বিশ্লেষণ ও অগ্রাধিকার সংকেত
          </h3>

          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">
এই ডেমো মডিউল দেখায় কীভাবে একটি এআই ইঞ্জিন বিভিন্ন পরিবেশগত
সংকেত একত্র করে দ্রুত সিদ্ধান্ত সহায়ক সারসংক্ষেপ তৈরি করতে পারে।
</p>

<p className="mt-2 text-xs text-slate-400">
ডেটা সংকেত: সেন্সর রিডিং • স্যাটেলাইট ইন্ডিকেটর • ঐতিহাসিক পরিদর্শন ডেটা
</p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-4 py-2 text-sm font-medium text-emerald-300">
          <Sparkles className="h-4 w-4" />
          Auto-updating Demo
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-lg font-semibold">{active.title}</p>
              <p className="mt-2 text-sm text-slate-300">{active.message}</p>
            </div>

            <div className="rounded-full bg-cyan-400/10 p-3 text-cyan-300">
              <Bot className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[18px] bg-white/5 p-4">
              <p className="text-xs text-slate-400">ঝুঁকির স্তর</p>
              <p className="mt-2 text-sm font-semibold text-rose-300">
                {active.status}
              </p>
            </div>

            <div className="rounded-[18px] bg-white/5 p-4">
              <p className="text-xs text-slate-400">সম্ভাব্য উৎস</p>
              <p className="mt-2 text-sm font-semibold text-white">
                {active.source}
              </p>
            </div>

            <div className="rounded-[18px] bg-white/5 p-4">
              <p className="text-xs text-slate-400">আস্থা স্কোর</p>
              <p className="mt-2 text-sm font-semibold text-white">
                {active.confidence}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
          <p className="text-sm font-semibold text-cyan-200">
            লাইভ ব্রিফিং চ্যানেল
          </p>

          <div className="mt-4 space-y-3">
            {briefings.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`w-full rounded-[18px] border px-4 py-4 text-left transition ${
                  activeIndex === index
                    ? "border-cyan-400 bg-cyan-400/10"
                    : "border-white/10 bg-white/5 hover:border-white/20"
                }`}
              >
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-1 text-xs text-slate-300">
                  উৎস: {item.source} • আস্থা: {item.confidence}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}