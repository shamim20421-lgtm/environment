"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Hotspot = {
  id: string | number;
  areaName: string;
  location: string;
  aqi: number;
  pm25: number;
  source: string;
  sourceConfidence: number;
  riskLevel: string;
  recommendedAction: string;
};

type Props = {
  hotspots: Hotspot[];
};

type StatusType = "পরিদর্শন বাকি" | "চলমান" | "সমাধান হয়েছে";
type FilterType = "সব" | "উচ্চ ঝুঁকি" | "চলমান" | "সমাধান হয়েছে";

function getRiskLabel(riskLevel: string) {
  const value = riskLevel.toLowerCase();

  if (value.includes("high")) return "উচ্চ ঝুঁকি";
  if (value.includes("medium")) return "মাঝারি ঝুঁকি";
  if (value.includes("low")) return "নিম্ন ঝুঁকি";

  return riskLevel;
}

function getSourceLabel(source: string) {
  const value = source.toLowerCase();

  if (value.includes("brick")) return "ইটভাটা";
  if (value.includes("industry")) return "শিল্পকারখানা";
  if (value.includes("traffic")) return "যানবাহন";
  if (value.includes("construction")) return "নির্মাণধুলো";

  return source;
}

function toBanglaNumber(value: string | number) {
  const english = String(value);
  const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

  return english.replace(/\d/g, (digit) => banglaDigits[Number(digit)]);
}

export function EnforcementPanelClient({ hotspots }: Props) {
  const [searchText, setSearchText] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterType>("সব");

  const [statuses, setStatuses] = useState<Record<string, StatusType>>(() => {
    const initial: Record<string, StatusType> = {};

    hotspots.forEach((hotspot, index) => {
      const key = String(hotspot.id);

      if (index % 3 === 0) initial[key] = "পরিদর্শন বাকি";
      else if (index % 3 === 1) initial[key] = "চলমান";
      else initial[key] = "সমাধান হয়েছে";
    });

    return initial;
  });

  const filteredHotspots = useMemo(() => {
    return hotspots.filter((hotspot) => {
      const id = String(hotspot.id);
      const currentStatus = statuses[id];
      const banglaRisk = getRiskLabel(hotspot.riskLevel);
      const banglaSource = getSourceLabel(hotspot.source);

      const matchesSearch =
        `${hotspot.areaName} ${hotspot.location} ${banglaSource} ${banglaRisk} ${currentStatus} ${hotspot.recommendedAction}`
          .toLowerCase()
          .includes(searchText.toLowerCase());

      const matchesFilter =
        activeFilter === "সব" ||
        (activeFilter === "উচ্চ ঝুঁকি" && banglaRisk === "উচ্চ ঝুঁকি") ||
        (activeFilter === "চলমান" && currentStatus === "চলমান") ||
        (activeFilter === "সমাধান হয়েছে" && currentStatus === "সমাধান হয়েছে");

      return matchesSearch && matchesFilter;
    });
  }, [hotspots, searchText, activeFilter, statuses]);

  const startInspection = (id: string | number) => {
    setStatuses((prev) => ({
      ...prev,
      [String(id)]: "চলমান",
    }));
  };

  const markResolved = (id: string | number) => {
    setStatuses((prev) => ({
      ...prev,
      [String(id)]: "সমাধান হয়েছে",
    }));
  };

  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
            অ্যাকশন কিউ
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            ফিল্টার, অনুসন্ধান ও স্ট্যাটাস আপডেট
          </h3>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row">
          <input
            type="text"
            placeholder="এলাকা, উৎস, ঝুঁকি বা স্ট্যাটাস লিখুন"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-river"
          />

          <button
            type="button"
            onClick={() => setSearchText(searchText)}
            className="rounded-2xl bg-river px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Search
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          {(["সব", "উচ্চ ঝুঁকি", "চলমান", "সমাধান হয়েছে"] as FilterType[]).map(
            (filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeFilter === filter
                    ? "bg-slate-950 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {filter}
              </button>
            )
          )}
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {filteredHotspots.length === 0 ? (
          <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
            কোনো ফলাফল পাওয়া যায়নি।
          </div>
        ) : (
          filteredHotspots.map((hotspot) => {
            const currentStatus = statuses[String(hotspot.id)];
            const banglaRisk = getRiskLabel(hotspot.riskLevel);
            const banglaSource = getSourceLabel(hotspot.source);

            return (
              <div
                key={hotspot.id}
                className="rounded-[24px] border border-slate-200 bg-slate-50 p-5"
              >
                <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-lg font-semibold text-slate-950">
                        {hotspot.areaName}
                      </h4>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          banglaRisk === "উচ্চ ঝুঁকি"
                            ? "bg-rose-100 text-rose-700"
                            : banglaRisk === "মাঝারি ঝুঁকি"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {banglaRisk}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          currentStatus === "সমাধান হয়েছে"
                            ? "bg-emerald-100 text-emerald-700"
                            : currentStatus === "চলমান"
                            ? "bg-sky-100 text-sky-700"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {currentStatus}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-slate-500">
                      {hotspot.location}
                    </p>
                  </div>

                  <Link
                    href={`/hotspots/${hotspot.id}`}
                    className="inline-flex items-center justify-center rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-river hover:text-river"
                  >
                    বিস্তারিত দেখুন
                  </Link>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  <div className="rounded-[18px] bg-white p-4">
                    <p className="text-xs text-slate-500">AQI</p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">
                      {toBanglaNumber(hotspot.aqi)}
                    </p>
                  </div>

                  <div className="rounded-[18px] bg-white p-4">
                    <p className="text-xs text-slate-500">PM2.5</p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">
                      {toBanglaNumber(hotspot.pm25)}
                    </p>
                  </div>

                  <div className="rounded-[18px] bg-white p-4">
                    <p className="text-xs text-slate-500">সম্ভাব্য উৎস</p>
                    <p className="mt-2 text-sm font-semibold text-slate-950">
                      {banglaSource}
                    </p>
                  </div>

                  <div className="rounded-[18px] bg-white p-4">
                    <p className="text-xs text-slate-500">আস্থা</p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">
                      {toBanglaNumber(Math.round(hotspot.sourceConfidence * 100))}%
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-[18px] bg-white p-4">
                  <p className="text-xs text-slate-500">করণীয়</p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    {hotspot.recommendedAction}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => startInspection(hotspot.id)}
                    className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    ইনস্পেকশন শুরু
                  </button>

                  <button
                    type="button"
                    onClick={() => markResolved(hotspot.id)}
                    className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    সমাধান হয়েছে
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}