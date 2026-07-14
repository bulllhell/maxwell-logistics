import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";
import { services } from "../../data/services";
import Button from "../../components/ui/Button";

const quoteServices = services.filter((s) => s.type === "quote");

const detailsPlaceholder = {
  relocation: "What are you moving? Rough size or number of items, and anything else we should know.",
  container: "Container size, weight, and pickup or drop off details.",
  haulage: "Type and quantity of goods, and any special handling.",
  "special-escort": "How many escort vehicles, armed or unarmed team, route, and any special requirements.",
};

const steps = [
  { n: 1, label: "Your details" },
  { n: 2, label: "We review" },
  { n: 3, label: "We send a quote" },
];

const fieldClass =
  "w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-ink/70";

export default function QuotePage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const initialService =
    quoteServices.find((s) => s.id === serviceId)?.id ||
    (quoteServices[0] && quoteServices[0].id) ||
    "";

  const [form, setForm] = useState({
    service: initialService,
    name: "",
    phone: "",
    pickup: "",
    destination: "",
    date: "",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const canSubmit =
    form.service &&
    form.name &&
    form.phone &&
    form.pickup &&
    form.destination &&
    form.details;

  const handleSubmit = () => {
    // Real submission to Firebase comes in the backend phase.
    setSubmitted(true);
    toast.success("Quote request sent");
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <CheckCircle2 className="mx-auto text-brand-500" size={64} />
          <h1 className="mt-5 text-2xl font-bold text-ink">Request received</h1>
          <p className="mt-2 text-ink/60">
            Thank you, {form.name}. Maxwell Logistics will review your request
            and send you a quote shortly.
          </p>
          <Link to="/" className="mt-8 inline-block">
            <Button size="lg">Back to home</Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-peach-100 to-transparent" />

      <div className="relative mx-auto max-w-2xl px-5 pb-20">
        <header className="flex items-center justify-between border-b border-brand-100 py-5">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/60 transition hover:text-brand-500"
          >
            <ArrowLeft size={16} />
            Back
          </button>
          <span className="text-xs font-medium uppercase tracking-widest text-ink/40">
            Request a quote
          </span>
        </header>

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

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-8 rounded-2xl border border-brand-100 bg-white p-6 shadow-card sm:p-8"
        >
          <h1 className="text-xl font-bold text-ink">Tell us what you need</h1>
          <p className="mt-0.5 text-sm text-ink/55">
            We will review your request and send a price.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelClass}>Service</label>
              <select
                className={fieldClass}
                value={form.service}
                onChange={update("service")}
              >
                {quoteServices.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Full name</label>
              <input
                className={fieldClass}
                placeholder="e.g. Adewale Johnson"
                value={form.name}
                onChange={update("name")}
              />
            </div>

            <div>
              <label className={labelClass}>Phone number</label>
              <input
                className={fieldClass}
                placeholder="e.g. 0803 000 0000"
                value={form.phone}
                onChange={update("phone")}
              />
            </div>

            <div>
              <label className={labelClass}>Pickup location</label>
              <input
                className={fieldClass}
                placeholder="e.g. Bodija, Ibadan"
                value={form.pickup}
                onChange={update("pickup")}
              />
            </div>

            <div>
              <label className={labelClass}>Destination</label>
              <input
                className={fieldClass}
                placeholder="e.g. Lekki, Lagos"
                value={form.destination}
                onChange={update("destination")}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Preferred date (optional)</label>
              <input
                type="date"
                className={fieldClass}
                value={form.date}
                onChange={update("date")}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Details</label>
              <textarea
                rows={4}
                className={fieldClass}
                placeholder={
                  detailsPlaceholder[form.service] ||
                  "Tell us what you need and anything else we should know."
                }
                value={form.details}
                onChange={update("details")}
              />
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <Link
              to="/"
              className="text-sm font-semibold text-ink/50 hover:text-brand-500"
            >
              Cancel
            </Link>
            <Button size="lg" disabled={!canSubmit} onClick={handleSubmit}>
              Send request
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}