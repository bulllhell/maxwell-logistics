import { useParams, useNavigate, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { getService } from "../../data/services";
import { formatNaira } from "../../lib/formatCurrency";
import StepIndicator from "../../components/public/StepIndicator";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function VehicleSelectPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const service = getService(serviceId);

  if (!service || service.type !== "fixed" || !service.vehicles) {
    return <Navigate to="/" replace />;
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-peach-100 to-transparent" />

      <div className="relative mx-auto max-w-3xl px-5 pb-20">
        <header className="flex items-center justify-between border-b border-brand-100 py-5">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/60 transition hover:text-brand-500"
          >
            <ArrowLeft size={16} />
            Back
          </button>
          <span className="text-xs font-medium uppercase tracking-widest text-ink/40">
            Choose a vehicle
          </span>
        </header>

        <div className="pt-8">
          <StepIndicator current={1} />
        </div>

        <div className="mt-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-peach-100 text-brand-500">
            <Icon size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-ink">{service.name}</h1>
            <p className="text-sm text-ink/55">
              Choose the vehicle you would like to book.
            </p>
          </div>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {service.vehicles.map((v) => (
            <motion.div key={v.id} variants={item}>
              <Link
                to={"/book/" + service.id + "/" + v.id}
                className="group flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-cardHover"
              >
                <h3 className="text-lg font-bold text-ink">{v.name}</h3>
                <p className="mt-1 flex-1 text-sm text-ink/55">{v.desc}</p>

                <div className="mt-4 flex items-center justify-between border-t border-brand-50 pt-4">
                  <span className="text-sm font-semibold text-brand-600">
                    {formatNaira(v.basePrice)}{" "}
                    <span className="font-normal text-ink/45">/ {v.unit}</span>
                  </span>
                  <span className="flex items-center gap-1 text-sm font-semibold text-ink/40 transition group-hover:text-brand-500">
                    Book
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {service.specialQuoteId && (
          <Link
            to={"/quote/" + service.specialQuoteId}
            className="group mt-4 flex items-center justify-between rounded-2xl border border-dashed border-brand-200 bg-brand-50/50 p-5 transition hover:border-brand-300 hover:bg-brand-50"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-500">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 className="font-bold text-ink">Need a special escort?</h3>
                <p className="text-sm text-ink/55">
                  Multiple vehicles, armed team, or a custom route. Request a quote.
                </p>
              </div>
            </div>
            <ArrowRight
              size={18}
              className="text-brand-400 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        )}
      </div>
    </div>
  );
}