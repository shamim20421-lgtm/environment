"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  Building2,
  Gavel,
  Home,
  LayoutDashboard,
  Map
} from "lucide-react";
import { TopHeader } from "@/components/top-header";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/", label: "হোম", icon: Home },
  { href: "/dashboard", label: "ড্যাশবোর্ড", icon: LayoutDashboard },
  { href: "/map-view", label: "মানচিত্র ভিউ", icon: Map },
  { href: "/enforcement", label: "এনফোর্সমেন্ট প্যানেল", icon: Gavel }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col px-4 py-4 sm:px-6 lg:flex-row lg:px-8">
        <aside className="mb-4 rounded-[28px] border border-white/70 bg-slate-950 px-5 py-6 text-white shadow-panel lg:mb-0 lg:flex lg:w-80 lg:flex-col">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                গণপ্রজাতন্ত্রী বাংলাদেশ সরকার
              </p>
              <h1 className="mt-3 text-2xl font-semibold leading-tight">
                বায়ুদূষণ উৎস নির্ধারণ ও প্রয়োগ ব্যবস্থা
              </h1>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs uppercase tracking-[0.24em] text-slate-300">
                <Building2 className="h-3.5 w-3.5 text-cyan-300" />
                ডেমো প্রস্তুত কমান্ড প্ল্যাটফর্ম
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 p-3">
              <AlertTriangle className="h-6 w-6 text-cyan-300" />
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-slate-300">জাতীয় কমান্ড ভিউ</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              সম্ভাব্য উৎস শনাক্ত করুন, আইনি প্রতিক্রিয়া অগ্রাধিকার দিন এবং উচ্চ ঝুঁকির এলাকাগুলোতে পরিদর্শন সমন্বয় করুন।
            </p>
          </div>

          <div className="mt-4 rounded-3xl border border-emerald-400/20 bg-emerald-400/10 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-emerald-200">
              উপস্থাপনার বার্তা
            </p>
            <p className="mt-2 text-sm leading-6 text-emerald-50/90">
              এআই কীভাবে পরিবেশ পর্যবেক্ষণকে দ্রুত ও অধিক জবাবদিহিমূলক প্রয়োগ সিদ্ধান্তে রূপ দিতে পারে তা প্রদর্শনের জন্য তৈরি।
            </p>
          </div>

          <nav className="mt-8 flex gap-3 overflow-x-auto lg:flex-col">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/"
                  ? pathname === item.href
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex min-w-fit items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                    active
                      ? "bg-cyan-400 text-slate-950"
                      : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 hidden rounded-3xl border border-cyan-400/30 bg-cyan-400/10 p-4 lg:block">
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-200">
              সাড়া প্রদানের প্রস্তুতি
            </p>
            <p className="mt-2 text-3xl font-semibold">৮২%</p>
            <p className="mt-2 text-sm text-cyan-50/80">
              এই রিপোর্টিং চক্রে পরিদর্শন দল ও আইনি কার্যপ্রবাহ সমন্বিত আছে।
            </p>
          </div>
        </aside>

        <main className="flex-1 lg:pl-6">
          <div className="rounded-[28px] border border-slate-200/80 bg-white/90 p-5 shadow-panel backdrop-blur sm:p-6 lg:min-h-[calc(100vh-2rem)] lg:p-8">
            <TopHeader />
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
