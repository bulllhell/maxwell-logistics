const steps = [
  { n: 1, label: "Select service" },
  { n: 2, label: "Enter details" },
  { n: 3, label: "Confirm and pay" },
];

// current: 1, 2, or 3. Highlights that step and everything before it.
export default function StepIndicator({ current = 1 }) {
  return (
    <div className="mx-auto flex max-w-xl items-center justify-center gap-2 sm:gap-4">
      {steps.map((s, i) => {
        const done = s.n <= current;
        return (
          <div key={s.n} className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2">
              <span
                className={
                  "flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold " +
                  (done ? "bg-brand-500 text-white" : "bg-brand-100 text-brand-500")
                }
              >
                {s.n}
              </span>
              <span
                className={
                  "text-xs font-semibold sm:text-sm " +
                  (s.n === current ? "text-ink" : "text-ink/40")
                }
              >
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <span className="h-px w-4 bg-brand-200 sm:w-8" />
            )}
          </div>
        );
      })}
    </div>
  );
}