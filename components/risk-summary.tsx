import { RiskLevel, getRiskLabelBn, toBanglaNumber } from "@/lib/data";
import { RiskBadge } from "@/components/risk-badge";

export function RiskSummary({
  risks
}: {
  risks: { level: RiskLevel; count: number }[];
}) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-river">
            ঝুঁকির সারাংশ
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            বর্তমান ঝুঁকি প্রোফাইল
          </h3>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {risks.map((risk) => (
          <div key={risk.level} className="rounded-[24px] bg-slate-50 p-5">
            <RiskBadge riskLevel={risk.level} />
            <p className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">
              {toBanglaNumber(risk.count)}
            </p>
            <p className="mt-2 text-sm text-slate-600">
              {getRiskLabelBn(risk.level)} হিসেবে চিহ্নিত হটস্পট।
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
