import { LucideIcon } from "lucide-react";

type StatCardProps = {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
};

export function StatCard({ label, value, detail, icon: Icon }: StatCardProps) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            {label}
          </p>
          <p className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">
            {value}
          </p>
        </div>
        <div className="rounded-2xl bg-sky-100 p-3 text-river shadow-sm">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-5 text-sm leading-7 text-slate-600">{detail}</p>
    </div>
  );
}
