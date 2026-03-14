import dhakaData from "@/data/dhaka_pollution_mock.json";

export type PollutionSource =
  | "Brick Kiln"
  | "Traffic"
  | "Industry"
  | "Construction Dust";

export type RiskLevel = "Severe" | "High" | "Elevated";
export type EnforcementStatus = "pending" | "active" | "resolved";

export type RawHotspot = {
  id: string;
  area_name: string;
  latitude: number;
  longitude: number;
  AQI: number;
  PM2_5: number;
  likely_source: PollutionSource;
  confidence_score: number;
  risk_level: RiskLevel;
  status: string;
  recommended_action: string;
  trend: string;
};

export type Hotspot = {
  id: string;
  areaName: string;
  latitude: number;
  longitude: number;
  aqi: number;
  pm25: number;
  source: PollutionSource;
  sourceConfidence: number;
  riskLevel: RiskLevel;
  status: string;
  enforcementStatus: EnforcementStatus;
  recommendedAction: string;
  trend: string;
  location: string;
  nextStep: string;
};

const rawHotspots = dhakaData as RawHotspot[];

function deriveNextStep(status: string, source: PollutionSource) {
  if (status.includes("Pending") || status.includes("Scheduled")) {
    return "২৪ ঘণ্টার মধ্যে জেলা পর্যায়ের পরিদর্শন দল পাঠাতে হবে।";
  }

  if (status.includes("Notice") || status.includes("Compliance")) {
    return "প্রমাণ নথিভুক্ত করে আনুষ্ঠানিক নোটিশ জারি করতে হবে।";
  }

  if (status.includes("Review")) {
    return "কারিগরি পর্যালোচনা জোরদার করে মাঠ-তথ্যের সঙ্গে উৎস নির্ধারণ মিলিয়ে দেখতে হবে।";
  }

  if (source === "Brick Kiln") {
    return "ইটভাটার অনুমোদন যাচাই করে অননুমোদিত ইউনিটের বিরুদ্ধে নোট প্রস্তুত করতে হবে।";
  }

  if (source === "Traffic") {
    return "মোবাইল কোর্ট ও পরিবহন তদারকি যৌথভাবে চালু করতে হবে।";
  }

  if (source === "Industry") {
    return "স্ট্যাক নিয়ন্ত্রণ ব্যবস্থা এবং নির্গমন রেকর্ড পরীক্ষা করতে হবে।";
  }

  return "ধুলো নিয়ন্ত্রণ ব্যবস্থা কার্যকর করে ফলো-আপ পরিদর্শন নির্ধারণ করতে হবে।";
}

function deriveEnforcementStatus(status: string): EnforcementStatus {
  const lower = status.toLowerCase();

  if (lower.includes("compliance") || lower.includes("resolved")) {
    return "resolved";
  }

  if (
    lower.includes("review") ||
    lower.includes("investigation") ||
    lower.includes("response") ||
    lower.includes("validation") ||
    lower.includes("ongoing") ||
    lower.includes("drafted") ||
    lower.includes("queue")
  ) {
    return "active";
  }

  return "pending";
}

export const hotspots: Hotspot[] = rawHotspots.map((item) => ({
  id: item.id,
  areaName: item.area_name,
  latitude: item.latitude,
  longitude: item.longitude,
  aqi: item.AQI,
  pm25: item.PM2_5,
  source: item.likely_source,
  sourceConfidence: item.confidence_score,
  riskLevel: item.risk_level,
  status: item.status,
  enforcementStatus: deriveEnforcementStatus(item.status),
  recommendedAction: item.recommended_action,
  trend: item.trend,
  location: `${item.area_name}, ঢাকা`,
  nextStep: deriveNextStep(item.status, item.likely_source),
}));

export function getHotspotById(id: string) {
  return hotspots.find((hotspot) => hotspot.id === id);
}

export function getSourceBreakdown() {
  const totals = hotspots.reduce<Record<PollutionSource, number>>(
    (acc, hotspot) => {
      acc[hotspot.source] += 1;
      return acc;
    },
    {
      "Brick Kiln": 0,
      Traffic: 0,
      Industry: 0,
      "Construction Dust": 0,
    }
  );

  return Object.entries(totals).map(([source, count]) => ({
    source: source as PollutionSource,
    count,
  }));
}

export function getRiskBreakdown() {
  const levels: RiskLevel[] = ["Severe", "High", "Elevated"];

  return levels.map((level) => ({
    level,
    count: hotspots.filter((hotspot) => hotspot.riskLevel === level).length,
  }));
}

export function getHeadlineStats() {
  const avgPm25 = Math.round(
    hotspots.reduce((sum, hotspot) => sum + hotspot.pm25, 0) / hotspots.length
  );

  const highRiskZones = hotspots.filter(
    (hotspot) => hotspot.riskLevel === "High" || hotspot.riskLevel === "Severe"
  ).length;

  const pendingInspections = hotspots.filter(
    (hotspot) => hotspot.enforcementStatus === "pending"
  ).length;

  const sourceBreakdown = getSourceBreakdown();
  const dominantSource =
    [...sourceBreakdown].sort((a, b) => b.count - a.count)[0]?.source ?? "Traffic";

  return {
    avgPm25,
    totalHotspots: hotspots.length,
    highRiskZones,
    pendingInspections,
    dominantSource,
  };
}

export function getPriorityAlerts() {
  return hotspots
    .filter(
      (hotspot) =>
        hotspot.riskLevel === "Severe" ||
        (hotspot.riskLevel === "High" && hotspot.sourceConfidence >= 0.9)
    )
    .slice(0, 4);
}

export function getRecentEnforcementActivity() {
  return hotspots.slice(0, 6).map((hotspot, index) => ({
    id: hotspot.id,
    title: `${hotspot.areaName} ${index % 2 === 0 ? "ফাইল হালনাগাদ" : "মামলা অগ্রগতি"}`,
    detail: getStatusLabelBn(hotspot.enforcementStatus),
    time: `${toBanglaNumber(index + 1)} ঘণ্টা আগে`,
  }));
}

export function getObservationTimeline(hotspot: Hotspot) {
  return [
    {
      label: "সেন্সর অস্বাভাবিকতা শনাক্ত",
      detail: `AQI ${toBanglaNumber(hotspot.aqi)} এবং PM2.5 ${toBanglaNumber(
        hotspot.pm25
      )} ug/m3 রেকর্ড হয়েছে।`,
      time: "০৬:৩০",
    },
    {
      label: "সম্ভাব্য উৎস হালনাগাদ",
      detail: `${getSourceLabelBn(hotspot.source)} উৎস হিসেবে ${toBanglaNumber(
        Math.round(hotspot.sourceConfidence * 100)
      )}% আস্থায় চিহ্নিত হয়েছে।`,
      time: "০৭:১০",
    },
    {
      label: "প্রতিক্রিয়া কার্যপ্রবাহ শুরু",
      detail: getStatusLabelBn(hotspot.enforcementStatus),
      time: "০৮:০০",
    },
  ];
}

export function getTrendSummary() {
  return {
    averageTrend: "+৮.৫%",
    risingClusters: 7,
    stabilizedZones: 3,
  };
}

export function getRiskTone(riskLevel: RiskLevel) {
  switch (riskLevel) {
    case "Severe":
      return "bg-rose-100 text-rose-700 ring-1 ring-inset ring-rose-200";
    case "High":
      return "bg-amber-100 text-amber-700 ring-1 ring-inset ring-amber-200";
    case "Elevated":
    default:
      return "bg-emerald-100 text-emerald-700 ring-1 ring-inset ring-emerald-200";
  }
}

export function getStatusTone(status: EnforcementStatus) {
  switch (status) {
    case "active":
      return "bg-amber-100 text-amber-700 ring-1 ring-inset ring-amber-200";
    case "resolved":
      return "bg-emerald-100 text-emerald-700 ring-1 ring-inset ring-emerald-200";
    case "pending":
    default:
      return "bg-sky-100 text-sky-700 ring-1 ring-inset ring-sky-200";
  }
}

export function getSourceTone(source: PollutionSource) {
  switch (source) {
    case "Brick Kiln":
      return "bg-orange-100 text-orange-700";
    case "Traffic":
      return "bg-blue-100 text-blue-700";
    case "Industry":
      return "bg-slate-200 text-slate-700";
    case "Construction Dust":
      return "bg-teal-100 text-teal-700";
    default:
      return "bg-slate-100 text-slate-700";
  }
}

export function getSourceColor(source: PollutionSource) {
  switch (source) {
    case "Brick Kiln":
      return "#ea580c";
    case "Traffic":
      return "#2563eb";
    case "Industry":
      return "#475569";
    case "Construction Dust":
      return "#0f766e";
    default:
      return "#475569";
  }
}

export function getRiskLabelBn(riskLevel: RiskLevel) {
  switch (riskLevel) {
    case "Severe":
      return "অতি উচ্চ ঝুঁকি";
    case "High":
      return "উচ্চ ঝুঁকি";
    case "Elevated":
    default:
      return "মাঝারি ঝুঁকি";
  }
}

export function getSourceLabelBn(source: PollutionSource) {
  switch (source) {
    case "Brick Kiln":
      return "ইটভাটা";
    case "Traffic":
      return "যানবাহন";
    case "Industry":
      return "শিল্পকারখানা";
    case "Construction Dust":
      return "নির্মাণধুলো";
    default:
      return "অনির্ধারিত";
  }
}

export function getStatusLabelBn(status: EnforcementStatus) {
  switch (status) {
    case "active":
      return "চলমান";
    case "resolved":
      return "সমাধান হয়েছে";
    case "pending":
    default:
      return "পরিদর্শন বাকি";
  }
}

export function toBanglaNumber(value: string | number) {
  return String(value).replace(/\d/g, (digit) => "০১২৩৪৫৬৭৮৯"[Number(digit)]);
}