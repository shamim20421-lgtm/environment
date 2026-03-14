import { PollutionSource, getSourceColor, getSourceLabelBn, toBanglaNumber } from "@/lib/data";

export function SourceStatGrid({
  sources
}: {
  sources: { source: PollutionSource; count: number }[];
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {sources.map((item) => (
        <div
          key={item.source}
          className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                উৎসের সংখ্যা
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-950">
                {getSourceLabelBn(item.source)}
              </h3>
            </div>
            <span
              className="h-4 w-4 rounded-full"
              style={{ backgroundColor: getSourceColor(item.source) }}
            />
          </div>
          <p className="mt-5 text-4xl font-semibold tracking-tight text-slate-950">
            {toBanglaNumber(item.count)}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            বর্তমান চক্রে এই উৎসের সঙ্গে সম্পর্কিত হটস্পট।
          </p>
        </div>
      ))}
    </div>
  );
}
