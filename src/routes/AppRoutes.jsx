import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/public/HomePage";
import VehicleSelectPage from "../pages/public/VehicleSelectPage";
import BookingPage from "../pages/public/BookingPage";
import ConfirmationPage from "../pages/public/ConfirmationPage";
import QuotePage from "../pages/public/QuotePage";

function Placeholder({ title }) {
  return (
    <div className="mx-auto max-w-lg px-5 py-24 text-center">
      <h1 className="text-2xl font-bold text-ink">{title}</h1>
      <p className="mt-2 text-ink/55">This page is coming in a later step.</p>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/service/:serviceId" element={<VehicleSelectPage />} />
      <Route path="/book/:serviceId/:vehicleId" element={<BookingPage />} />
      <Route path="/confirm" element={<ConfirmationPage />} />
      <Route path="/quote" element={<QuotePage />} />
      <Route path="/quote/:serviceId" element={<QuotePage />} />
      <Route path="*" element={<Placeholder title="Page not found" />} />
    </Routes>
  );
}