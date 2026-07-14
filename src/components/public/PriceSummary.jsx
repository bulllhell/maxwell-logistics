import { formatNaira } from "../../lib/formatCurrency";

// rows: [{ label, amount, muted }]. total: { label, amount }.
export default function PriceSummary({ rows = [], total }) {
  return (
    <div className="rounded-2xl border border-brand-100 bg-cream p-5">
      <div className="space-y-3">
        {rows.map((r, i) => (
          <div key={i} className="flex items-center justify-between text-sm">
            <span className={r.muted ? "text-ink/50" : "text-ink/70"}>
              {r.label}
            </span>
            <span
              className={
                "font-semibold " + (r.muted ? "text-ink/50" : "text-ink")
              }
            >
              {formatNaira(r.amount)}
            </span>
          </div>
        ))}
      </div>

      {total && (
        <div className="mt-4 flex items-center justify-between border-t border-brand-100 pt-4">
          <span className="text-sm font-bold text-ink">{total.label}</span>
          <span className="text-lg font-extrabold text-brand-600">
            {formatNaira(total.amount)}
          </span>
        </div>
      )}
    </div>
  );
}