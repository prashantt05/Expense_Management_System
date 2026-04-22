import { cn } from "../../utils/cn";
import { forwardRef } from "react";
import { motion } from "framer-motion";

export const Input = forwardRef(({ className, label, id, ...props }, ref) => {
  return (
    <div className="relative group w-full">
      <input
        ref={ref}
        id={id}
        placeholder=" "
        className={cn(
          "peer w-full bg-surface/50 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white outline-none transition-all duration-300",
          "focus:border-primary/50 focus:bg-surface focus:shadow-[0_0_15px_rgba(139,92,246,0.15)]",
          "hover:border-white/20",
          className
        )}
        {...props}
      />
      {label && (
        <label
          htmlFor={id}
          className="absolute left-4 top-4 text-sm text-gray-400 transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-0 peer-focus:text-xs peer-focus:text-primary pointer-events-none origin-left transform -translate-y-1/2 scale-75 peer-placeholder-shown:scale-100 peer-focus:scale-75"
        >
          {label}
        </label>
      )}
      <motion.div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent w-0 peer-focus:w-full transition-all duration-500 ease-out"
      />
    </div>
  );
});

Input.displayName = "Input";
