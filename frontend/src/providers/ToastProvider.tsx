import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type ToastTone = "success" | "error" | "info";

type Toast = {
  id: number;
  message: string;
  tone: ToastTone;
};

type ToastContextValue = {
  pushToast: (message: string, tone?: ToastTone) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const value = useMemo(() => ({
    pushToast(message: string, tone: ToastTone = "info") {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((current) => [...current, { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((current) => current.filter((toast) => toast.id !== id));
      }, 2600);
    }
  }), []);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed right-5 top-5 z-50 space-y-3">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={[
              "min-w-[240px] rounded-2xl border px-4 py-3 text-sm font-semibold shadow-soft",
              toast.tone === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "",
              toast.tone === "error" ? "border-rose-200 bg-rose-50 text-rose-700" : "",
              toast.tone === "info" ? "border-brand-200 bg-white text-slate-700" : ""
            ].join(" ")}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }
  return context;
}
