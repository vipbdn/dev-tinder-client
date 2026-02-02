import React, { useEffect } from "react";
import { CheckCircle, X } from "lucide-react";

const Toast = ({ message, isVisible, onClose, type = "success" }) => {
  // Auto-hide after 3 seconds
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <div
      className={`fixed bottom-4 right-4 z-[100] transition-all duration-500 transform ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0 pointer-events-none"
      }`}
    >
      <div className="bg-[var(--color-bg-800)] border-l-4 border-[var(--color-primary-500)] text-white px-6 py-4 rounded-[var(--radius-small)] shadow-[var(--shadow-custom)] flex items-center min-w-[300px] relative">
        <div className="mr-4 text-[var(--color-primary-500)]">
          <CheckCircle className="w-6 h-6" />
        </div>

        <div className="flex-grow">
          <p
            className="font-bold text-sm tracking-wide"
            style={{ fontFamily: "var(--font-heading-name)" }}
          >
            Success!
          </p>
          <p className="text-xs text-neutral-300">
            {message || "Action completed successfully."}
          </p>
        </div>

        <button
          onClick={onClose}
          className="ml-4 text-neutral-500 hover:text-white transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default Toast;
