import { EnforcementPanelClient } from "@/components/enforcement-panel-client";
import { PageHeader } from "@/components/page-header";
import { PitchPanel } from "@/components/pitch-panel";
import { getPriorityAlerts, hotspots, toBanglaNumber } from "@/lib/data";

export default function EnforcementPage() {
  const priorityCases = getPriorityAlerts().length;
  const avgConfidence = Math.round(
    (hotspots.reduce((sum, hotspot) => sum + hotspot.sourceConfidence, 0) / hotspots.length) * 100
  );

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="এনফোর্সমেন্ট প্যানেল"
        title="পরিদর্শন ও আইনগত প্রতিক্রিয়ার কার্যতালিকা"
        description="ঝুঁকিপূর্ণ হটস্পট পর্যালোচনা করুন, ফিল্টার ব্যবহার করুন এবং লোকাল স্টেটের মাধ্যমে স্ট্যাটাস আপডেট করে ডেমো উপস্থাপনাকে আরও বাস্তবসম্মত করুন।"
      />

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">অগ্রাধিকার কেস</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">
            {toBanglaNumber(priorityCases)}
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            উচ্চ ঝুঁকি বা উচ্চ আস্থার কেস যেগুলো দ্রুত পদক্ষেপের জন্য প্রস্তুত।
          </p>
        </div>
        <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">সক্রিয় হটস্পট</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">
            {toBanglaNumber(hotspots.length)}
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            ঢাকার পর্যবেক্ষণাধীন এলাকা যেগুলো প্রয়োগ কার্যপ্রবাহে অন্তর্ভুক্ত।
          </p>
        </div>
        <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">গড় আস্থা</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">
            {toBanglaNumber(avgConfidence)}%
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            সম্ভাব্য উৎস নির্ধারণের গড় আস্থার স্কোর।
          </p>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.18fr_0.82fr]">
        <EnforcementPanelClient hotspots={hotspots} />
        <PitchPanel
          title="প্রয়োগ কাঠামোর প্রভাব"
          points={[
            "সীমিত মাঠ-সামর্থ্য কীভাবে অগ্রাধিকারভিত্তিক কেসে ব্যবহার করা যায় তা দেখায়।",
            "এআই অন্তর্দৃষ্টি থেকে করণীয় সিদ্ধান্ত পর্যন্ত একটি সুস্পষ্ট সেতু তৈরি করে।",
            "ভবিষ্যতে কেস ম্যানেজমেন্ট ও মোবাইল পরিদর্শন টুল যুক্ত করার জন্য বাস্তবসম্মত ভিত্তি দেয়।"
          ]}
        />
      </section>
    </div>
  );
}
