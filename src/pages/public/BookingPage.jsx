import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { getService, getVehicle } from "../../data/services";
import { formatNaira } from "../../lib/formatCurrency";
import StepIndicator from "../../components/public/StepIndicator";
import Button from "../../components/ui/Button";

const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue",
  "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe",
  "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara",
  "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau",
  "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara", "FCT Abuja",
];

const fieldClass =
  "w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-ink/70";

export default function BookingPage() {
  const { serviceId, vehicleId } = useParams();
  const navigate = useNavigate();
  const service = getService(serviceId);
  const vehicle = getVehicle(serviceId, vehicleId);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    fromState: "",
    toState: "",
    date: "",
    notes: "",
  });

  if (!service || !vehicle) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 text-center">
        <h1 className="text-2xl font-bold text-ink">Vehicle not found</h1>
        <p className="mt-2 text-ink/55">
          That vehicle is not available for booking.
        </p>
        <Link to="/" className="mt-6 inline-block">
          <Button variant="outline">Back to services</Button>
        </Link>
      </div>
    );
  }

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const canContinue =
    form.name && form.phone && form.fromState && form.toState && form.date;

  const handleContinue = () => {
    navigate("/confirm", {
      state: { serviceId: service.id, vehicleId: vehicle.id, ...form },
    });
  };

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
            Booking
          </span>
        </header>

        <div className="pt-8">
          <StepIndicator current={2} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-8 rounded-2xl border border-brand-100 bg-white p-6 shadow-card sm:p-8"
        >
          <div className="mb-6 flex items-center justify-between border-b border-brand-50 pb-5">
            <div>
              <h1 className="text-xl font-bold text-ink">{vehicle.name}</h1>
              <p className="mt-0.5 text-sm text-ink/55">
                {service.name}. Enter your trip details.
              </p>
            </div>
            <span className="rounded-lg bg-peach-100 px-3 py-1.5 text-sm font-semibold text-brand-600">
              {formatNaira(vehicle.basePrice)} / {vehicle.unit}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelClass}>Full name</label>
              <input
                className={fieldClass}
                placeholder="e.g. Adewale Johnson"
                value={form.name}
                onChange={update("name")}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Phone number</label>
              <input
                className={fieldClass}
                placeholder="e.g. 0803 000 0000"
                value={form.phone}
                onChange={update("phone")}
              />
            </div>

            <div>
              <label className={labelClass}>From (state)</label>
              <select
                className={fieldClass}
                value={form.fromState}
                onChange={update("fromState")}
              >
                <option value="">Select state</option>
                {NIGERIAN_STATES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>To (state)</label>
              <select
                className={fieldClass}
                value={form.toState}
                onChange={update("toState")}
              >
                <option value="">Select state</option>
                {NIGERIAN_STATES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Date needed</label>
              <input
                type="date"
                className={fieldClass}
                value={form.date}
                onChange={update("date")}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Notes (optional)</label>
              <textarea
                rows={3}
                className={fieldClass}
                placeholder="Anything we should know?"
                value={form.notes}
                onChange={update("notes")}
              />
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <Link to="/" className="text-sm font-semibold text-ink/50 hover:text-brand-500">
              Cancel
            </Link>
            <Button size="lg" disabled={!canContinue} onClick={handleContinue}>
              Continue to payment
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}