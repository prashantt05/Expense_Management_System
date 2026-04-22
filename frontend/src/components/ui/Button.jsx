import { cn } from "../../utils/cn";
import { motion } from "framer-motion";

export function Button({ className, variant = "primary", children, ...props }) {
  const baseStyles = "relative inline-flex items-center justify-center px-6 py-3 font-medium transition-all duration-300 rounded-xl overflow-hidden group";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-dark shadow-[0_0_15px_rgba(139,92,246,0.5)] hover:shadow-[0_0_25px_rgba(139,92,246,0.8)]",
    secondary: "bg-surface-light text-white hover:bg-white/10 border border-white/10",
    outline: "border border-primary text-primary hover:bg-primary/10",
    ghost: "text-gray-300 hover:text-white hover:bg-white/5",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {/* Glossy overlay effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
