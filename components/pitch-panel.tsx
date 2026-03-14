type PitchPanelProps = {
  title: string;
  points: string[];
};

export function PitchPanel({ title, points }: PitchPanelProps) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
        উপস্থাপনা নোট
      </p>
      <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
        {title}
      </h3>
      <div className="mt-5 space-y-3">
        {points.map((point) => (
          <div
            key={point}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-7 text-slate-700"
          >
            {point}
          </div>
        ))}
      </div>
    </div>
  );
}
