import { useState } from "react";
import { useLocation, useNavigate, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, MapPin, Calendar, User } from "lucide-react";
import toast from "react-hot-toast";
import { getService, getVehicle } from "../../data/services";
import { formatNaira } from "../../lib/formatCurrency";
import StepIndicator from "../../components/public/StepIndicator";
import PriceSummary from "../../components/public/PriceSummary";
import Button from "../../components/ui/Button";

export default function ConfirmationPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const draft = location.state;
  const [confirmed, setConfirmed] = useState(false);

  if (!draft || !draft.serviceId || !draft.vehicleId) {
    return <Navigate to="/" replace />;
  }

  const service = getService(draft.serviceId);
  const vehicle = getVehicle(draft.serviceId, draft.vehicleId);
  if (!service || !vehicle) return <Navigate to="/" replace />;

  const balance = vehicle.basePrice - vehicle.deposit;

  const handlePay = () => {
    // Real Paystack call comes in the backend phase.
    setConfirmed(true);
    toast.success("Booking confirmed");
  };

  if (confirmed) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <CheckCircle2 className="mx-auto text-brand-500" size={64} />
          <h1 className="mt-5 text-2xl font-bold text-ink">Booking confirmed</h1>
          <p className="mt-2 text-ink/60">
            Thank you, {draft.name}. Maxwell Logistics will reach out shortly to
            finalise your {vehicle.name} booking.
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
            Confirm and pay
          </span>
        </header>

        <div className="pt-8">
          <StepIndicator current={3} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-8 rounded-2xl border border-brand-100 bg-white p-6 shadow-card sm:p-8"
        >
          <h1 className="text-xl font-bold text-ink">Review your booking</h1>
          <p className="mt-0.5 text-sm text-ink/55">
            {vehicle.name} ({service.name})
          </p>

          <div className="mt-6 space-y-4 border-y border-brand-50 py-6">
            <div className="flex items-center gap-3 text-sm">
              <User size={18} className="text-brand-400" />
              <span className="text-ink/70">{draft.name}</span>
              <span className="text-ink/40">{draft.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin size={18} className="text-brand-400" />
              <span className="text-ink/70">
                {draft.fromState} to {draft.toState}
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar size={18} className="text-brand-400" />
              <span className="text-ink/70">{draft.date}</span>
            </div>
            {draft.notes && (
              <p className="rounded-xl bg-cream p-3 text-sm text-ink/60">
                {draft.notes}
              </p>
            )}
          </div>

          <div className="mt-6">
            <PriceSummary
              rows={[
                { label: vehicle.name + " (" + vehicle.unit + ")", amount: vehicle.basePrice },
                { label: "Balance on delivery", amount: balance, muted: true },
              ]}
              total={{ label: "Deposit due now", amount: vehicle.deposit }}
            />
          </div>

          <div className="mt-8 flex items-center justify-between">
            <Link
              to="/"
              className="text-sm font-semibold text-ink/50 hover:text-brand-500"
            >
              Cancel
            </Link>
            <Button size="lg" onClick={handlePay}>
              Pay deposit of {formatNaira(vehicle.deposit)}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}