import React from "react";
import { motion } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

/**
 * `tone="dark"` is for the terminal, which stays dark in both themes and so
 * cannot use the theme tokens.
 */
export default function BackButton({ tone = "theme", label = "Back" }) {
  const navigate = useNavigate();

  const goBack = () => {
    // Deep links have no history to pop, so fall back to the home page.
    const canGoBack = window.history.state && window.history.state.idx > 0;
    if (canGoBack) navigate(-1);
    else navigate("/");
  };

  const tones = {
    theme:
      "bg-panel border-edge text-muted hover:text-red-400 hover:border-red-400/50",
    dark: "bg-gray-900/80 border-gray-700 text-gray-300 hover:text-red-400 hover:border-red-400/50",
  };

  return (
    <motion.button
      type="button"
      onClick={goBack}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      whileTap={{ scale: 0.96 }}
      aria-label={label}
      className={`group inline-flex items-center justify-center gap-2 rounded-full border
                  px-3 py-2 sm:px-4 min-h-[44px] min-w-[44px]
                  text-sm font-medium backdrop-blur-sm transition-all duration-300
                  cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-400/60
                  ${tones[tone]}`}
    >
      <FiArrowLeft className="text-base transition-transform duration-300 group-hover:-translate-x-0.5" />
      <span className="hidden sm:inline">{label}</span>
    </motion.button>
  );
}
