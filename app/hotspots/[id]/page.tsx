import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MapPin, Siren, Waves } from "lucide-react";
import { ActivityTimeline } from "@/components/activity-timeline";
import { PageHeader } from "@/components/page-header";
import { PitchPanel } from "@/components/pitch-panel";
import { RiskBadge } from "@/components/risk-badge";
import { StatusBadge } from "@/components/status-badge";
import {
  getHotspotById,
  getObservationTimeline,
  getSourceLabelBn,
  getSourceTone,
  toBanglaNumber
} from "@/lib/data";

export default async function HotspotDetailsPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const hotspot = getHotspotById(id);

  if (!hotspot) {
    notFound();
  }

  const timeline = getObservationTimeline(hotspot);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="হটস্পট বিস্তারিত"
        title={hotspot.areaName}
        description="একটি নির্দিষ্ট হটস্পটের ঝুঁকি, AQI, PM2.5, সম্ভাব্য উৎস, আস্থার স্কোর, প্রবণতা এবং প্রয়োগযোগ্য পরবর্তী পদক্ষেপ এখানে একসাথে দেখানো হয়েছে।"
      />

      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-sm font-medium text-river hover:text-sky-700"
      >
        <ArrowLeft className="h-4 w-4" />
        ড্যাশবোর্ডে ফিরে যান
      </Link>

      <section className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
        <div className="space-y-6">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <RiskBadge riskLevel={hotspot.riskLevel} />
              <StatusBadge status={hotspot.enforcementStatus} />
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getSourceTone(
                  hotspot.source
                )}`}
              >
                {getSourceLabelBn(hotspot.source)}
              </span>
              <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {toBanglaNumber(Math.round(hotspot.sourceConfidence * 100))}% আস্থা
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-3xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <Siren className="h-4 w-4" />
                  AQI
                </div>
                <p className="mt-3 text-3xl font-semibold text-slate-950">
                  {toBanglaNumber(hotspot.aqi)}
                </p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <Waves className="h-4 w-4" />
                  PM2.5
                </div>
                <p className="mt-3 text-3xl font-semibold text-slate-950">
                  {toBanglaNumber(hotspot.pm25)} ug/m3
                </p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <MapPin className="h-4 w-4" />
                  এলাকা
                </div>
                <p className="mt-3 text-xl font-semibold text-slate-950">{hotspot.areaName}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <CheckCircle2 className="h-4 w-4" />
                  পরিদর্শনের অবস্থা
                </div>
                <p className="mt-3 text-xl font-semibold text-slate-950">
                  <StatusBadge status={hotspot.enforcementStatus} />
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-[24px] border border-slate-200 p-5">
                <p className="text-sm font-medium text-slate-500">অবস্থান</p>
                <p className="mt-3 text-lg font-semibold text-slate-950">{hotspot.location}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  স্থানাঙ্ক: {hotspot.latitude}, {hotspot.longitude}
                </p>
              </div>
              <div className="rounded-[24px] border border-slate-200 p-5">
                <p className="text-sm font-medium text-slate-500">প্রবণতা</p>
                <p className="mt-3 text-lg font-semibold text-rose-600">{hotspot.trend}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  সম্ভাব্য উৎস বর্তমানে {getSourceLabelBn(hotspot.source)} হিসেবে মূল্যায়িত।
                </p>
              </div>
            </div>
          </div>

          <ActivityTimeline items={timeline} />
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">করণীয়</p>
            <p className="mt-4 text-base leading-8 text-slate-100">
              {hotspot.recommendedAction}
            </p>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">পরবর্তী প্রয়োগ পদক্ষেপ</p>
            <p className="mt-4 text-base leading-8 text-slate-800">{hotspot.nextStep}</p>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">পর্যবেক্ষণ প্যানেল</p>
            <div className="mt-4 space-y-4 text-sm leading-7 text-slate-700">
              <p>
                ঝুঁকির মাত্রা <strong>{hotspot.riskLevel === "Severe" ? "উচ্চ" : hotspot.riskLevel === "High" ? "মাঝারি" : "নিম্ন"}</strong>,
                তাই এই কেসটি কমান্ড কিউতে দৃশ্যমান রাখা প্রয়োজন।
              </p>
              <p>
                সম্ভাব্য উৎস <strong>{getSourceLabelBn(hotspot.source)}</strong> এবং আস্থার স্কোর{" "}
                <strong>{toBanglaNumber(Math.round(hotspot.sourceConfidence * 100))}%</strong>।
              </p>
              <p>
                বর্তমান প্রবণতা <strong>{hotspot.trend}</strong>, তাই অব্যাহত নজরদারি জরুরি।
              </p>
            </div>
          </div>
          <PitchPanel
            title="মূল্যায়নকারীদের জন্য কেস উদাহরণ"
            points={[
              "একটি হটস্পট কীভাবে এআই সংকেত থেকে প্রয়োগযোগ্য সুপারিশে রূপ নেয় তা দেখায়।",
              "ভবিষ্যতে মাঠপর্যায়ের নোট, ছবি এবং আইনি নথি যুক্ত করার সুযোগ রাখে।",
              "ফান্ডিং পিচে বাস্তবসম্মত, সহজবোধ্য এবং মানব-পাঠযোগ্য উদাহরণ প্রদান করে।"
            ]}
          />
        </div>
      </section>
    </div>
  );
}
