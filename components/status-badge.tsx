import { EnforcementStatus, getStatusLabelBn, getStatusTone } from "@/lib/data";

export function StatusBadge({ status }: { status: EnforcementStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${getStatusTone(
        status
      )}`}
    >
      {getStatusLabelBn(status)}
    </span>
  );
}
