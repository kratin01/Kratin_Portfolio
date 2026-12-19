import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function BackButton({ tone = "theme", label = "Back to portfolio" }) {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      onClick={() => window.history.state?.idx > 0 ? navigate(-1) : navigate("/", { replace: true })}
      className={`inline-flex items-center gap-2 min-h-11 text-sm font-medium ${tone === "dark"
        ? "text-stone-300 hover:text-white"
        : "hover:text-[var(--accent)]"}`}
    >
      <ArrowLeft size={17} aria-hidden="true" />
      {label}
    </button>
  );
}
