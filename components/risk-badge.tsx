import { RiskLevel, getRiskLabelBn, getRiskTone } from "@/lib/data";

export function RiskBadge({ riskLevel }: { riskLevel: RiskLevel }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${getRiskTone(
        riskLevel
      )}`}
    >
      {getRiskLabelBn(riskLevel)}
    </span>
  );
}
