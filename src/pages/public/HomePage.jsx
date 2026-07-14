import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { services, startingPrice } from "../../data/services";
import { formatNaira } from "../../lib/formatCurrency";

const visibleServices = services.filter((s) => !s.hideFromHome);

const steps = [
  { n: 1, label: "Select service" },
  { n: 2, label: "Enter details" },
  { n: 3, label: "Confirm and pay" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-peach-100 to-transparent" />

      <div className="relative mx-auto max-w-5xl px-5 pb-20">
        <header className="flex items-center justify-between border-b border-brand-100 py-5">
          <div className="leading-none">
            <span className="block font-display text-xl font-extrabold tracking-tight text-brand-600">
              MAXWELL
            </span>
            <span className="block text-xs font-semibold tracking-[0.22em] text-ink/50">
              LOGISTICS / IBADAN
            </span>
          </div>
          <span className="hidden text-xs font-medium uppercase tracking-widest text-ink/40 sm:block">
            Book online
          </span>
        </header>

        <section className="pt-10 text-center sm:pt-14">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mx-auto max-w-2xl text-4xl font-extrabold leading-tight text-ink sm:text-5xl"
          >
            Move anything,{" "}
            <span className="text-brand-500">anywhere in Nigeria.</span>
          </motion.h1>
          <p className="mx-auto mt-4 max-w-md text-base text-ink/60">
            A faster way to hire vehicles, move home or office, and arrange
            interstate escort.
          </p>
        </section>

        <div className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-2 sm:gap-4">
          {steps.map((s, i) => (
            <div key={s.n} className="flex items-center gap-2 sm:gap-4">
              <div className="flex items-center gap-2">
                <span
                  className={
                    "flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold " +
                    (i === 0 ? "bg-brand-500 text-white" : "bg-brand-100 text-brand-500")
                  }
                >
                  {s.n}
                </span>
                <span
                  className={
                    "text-xs font-semibold sm:text-sm " +
                    (i === 0 ? "text-ink" : "text-ink/40")
                  }
                >
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <span className="h-px w-4 bg-brand-200 sm:w-8" />
              )}
            </div>
          ))}
        </div>

        <section className="mt-12">
          <div className="mb-5 flex items-baseline justify-between">
            <h2 className="text-lg font-bold text-ink">Select a service</h2>
            <span className="text-sm text-ink/45">
              {visibleServices.length} options
            </span>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleServices.map((s) => {
              const Icon = s.icon;
              const isFixed = s.type === "fixed";
              const from = isFixed ? startingPrice(s) : null;
              const to = isFixed ? "/service/" + s.id : "/quote/" + s.id;
              return (
                <motion.div key={s.id} variants={item}>
                  <Link
                    to={to}
                    className="group flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-cardHover"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-peach-100 text-brand-500">
                      <Icon size={24} />
                    </div>

                    <h3 className="text-lg font-bold text-ink">{s.name}</h3>
                    <p className="mt-1 flex-1 text-sm text-ink/55">{s.desc}</p>

                    <div className="mt-4 flex items-center justify-between border-t border-brand-50 pt-4">
                      {isFixed ? (
                        <span className="text-sm font-semibold text-brand-600">
                          From {formatNaira(from)}
                        </span>
                      ) : (
                        <span className="rounded-full bg-rose-300/25 px-3 py-1 text-xs font-semibold text-rose-500">
                          Get a quote
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-sm font-semibold text-ink/40 transition group-hover:text-brand-500">
                        Select
                        <ArrowRight
                          size={16}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </section>
      </div>
    </div>
  );
}