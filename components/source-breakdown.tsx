import {
  PollutionSource,
  getSourceColor,
  getSourceLabelBn,
  toBanglaNumber
} from "@/lib/data";

export function SourceBreakdown({
  sources
}: {
  sources: { source: PollutionSource; count: number }[];
}) {
  const max = Math.max(...sources.map((item) => item.count));
  const total = sources.reduce((sum, item) => sum + item.count, 0);
  let cumulative = 0;

  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
            উৎস বণ্টন
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            সম্ভাব্য দূষণের প্রধান উৎসসমূহ
          </h3>
        </div>
        <p className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
          {toBanglaNumber(total)} টি নজরদারি এলাকা
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="mx-auto flex w-full max-w-[240px] items-center justify-center">
          <div
            className="relative h-52 w-52 rounded-full"
            style={{
              background: `conic-gradient(${sources
                .map((item) => {
                  const start = (cumulative / total) * 360;
                  cumulative += item.count;
                  const end = (cumulative / total) * 360;
                  return `${getSourceColor(item.source)} ${start}deg ${end}deg`;
                })
                .join(", ")})`
            }}
          >
            <div className="absolute inset-5 flex flex-col items-center justify-center rounded-full bg-white text-center shadow-inner">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">মোট</p>
              <p className="mt-2 text-4xl font-semibold text-slate-950">
                {toBanglaNumber(total)}
              </p>
              <p className="mt-1 text-sm text-slate-500">সক্রিয় রেকর্ড</p>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          {sources.map((item) => (
            <div key={item.source}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <span
                    className="h-3.5 w-3.5 rounded-full"
                    style={{ backgroundColor: getSourceColor(item.source) }}
                  />
                  <span className="font-medium text-slate-800">
                    {getSourceLabelBn(item.source)}
                  </span>
                </div>
                <span className="text-slate-500">
                  {toBanglaNumber(item.count)} টি ({toBanglaNumber(
                    Math.round((item.count / total) * 100)
                  )}
                  %)
                </span>
              </div>
              <div className="h-3 rounded-full bg-slate-100">
                <div
                  className="h-3 rounded-full"
                  style={{
                    width: `${(item.count / max) * 100}%`,
                    backgroundColor: getSourceColor(item.source)
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
