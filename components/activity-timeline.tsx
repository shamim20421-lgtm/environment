type TimelineItem = {
  label: string;
  detail: string;
  time: string;
};

export function ActivityTimeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
        পর্যবেক্ষণ সময়রেখা
      </p>
      <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
        কার্যক্রম ও প্রতিক্রিয়ার ইতিহাস
      </h3>

      <div className="mt-6 space-y-5">
        {items.map((item, index) => (
          <div key={`${item.time}-${item.label}`} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="h-3.5 w-3.5 rounded-full bg-river" />
              {index < items.length - 1 ? <div className="mt-2 h-full w-px bg-slate-200" /> : null}
            </div>
            <div className="pb-5">
              <p className="text-sm font-semibold text-slate-950">{item.label}</p>
              <p className="mt-1 text-sm leading-7 text-slate-600">{item.detail}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.24em] text-slate-400">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
