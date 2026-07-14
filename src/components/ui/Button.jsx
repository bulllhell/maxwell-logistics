import { motion } from "framer-motion";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
  primary: "bg-brand-500 text-white shadow-card hover:bg-brand-600",
  outline: "border border-brand-200 bg-white text-brand-600 hover:bg-brand-50",
  ghost: "text-ink/60 hover:text-brand-500",
};

const sizes = {
  sm: "px-3 py-2 text-sm",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={base + " " + variants[variant] + " " + sizes[size] + " " + className}
      {...props}
    >
      {children}
    </motion.button>
  );
}