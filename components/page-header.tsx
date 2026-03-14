type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-5 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-river">
          {eyebrow}
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">{description}</p>
      </div>
      <div className="rounded-[24px] border border-slate-200 bg-gradient-to-b from-white to-slate-50 px-5 py-4 text-sm text-slate-600 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
          পর্যবেক্ষণ চক্র
        </p>
        <p className="mt-2 font-medium text-slate-800">
          সর্বশেষ হালনাগাদ: ১৪ মার্চ ২০২৬, ০৮:৩০
        </p>
      </div>
    </div>
  );
}
