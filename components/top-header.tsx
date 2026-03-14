"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Bell, ChevronRight, Search, Sparkles } from "lucide-react";

const labels: Record<string, string> = {
  "/": "হোম",
  "/dashboard": "ড্যাশবোর্ড",
  "/map-view": "মানচিত্র ভিউ",
  "/enforcement": "এনফোর্সমেন্ট প্যানেল",
};

export function TopHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");

  const current =
    pathname.startsWith("/hotspots/")
      ? "হটস্পট বিস্তারিত"
      : labels[pathname] ?? "প্ল্যাটফর্ম";

  const handleSearch = () => {
    const q = query.trim();
    if (!q) return;

    router.push(`/enforcement?search=${encodeURIComponent(q)}`);
  };

  const handleDemo = () => {
    router.push("/dashboard");
  };

  return (
    <header className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 xl:flex-row xl:items-center xl:justify-between">
      <div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-river">
            প্ল্যাটফর্ম
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span>{current}</span>
        </div>

        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 xl:text-3xl">
          বাংলাদেশ পরিবেশগত বুদ্ধিমত্তা কমান্ড সেন্টার
        </h1>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <Search className="h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="হটস্পট, এলাকা বা উৎস খুঁজুন"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
            className="w-52 bg-transparent text-sm outline-none placeholder:text-slate-400 md:w-64"
          />
        </div>

        <button
          type="button"
          onClick={handleDemo}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          <Sparkles className="h-4 w-4" />
          আইসিটি ডিভিশন ডেমো
        </button>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-river hover:text-river"
        >
          <Bell className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}