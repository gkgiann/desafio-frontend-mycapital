import * as Toast from "@radix-ui/react-toast";
import { useMemo, useState, type ReactNode } from "react";
import {
  ToastContext,
  type ToastPayload,
  type ToastVariant,
} from "../contexts/ToastContext";

type ToastState = {
  open: boolean;
  title: string;
  description?: string;
  variant: ToastVariant;
};

const toastVariantClasses: Record<ToastVariant, string> = {
  success: "border-emerald-200 bg-emerald-50 text-emerald-900",
  info: "border-slate-200 bg-white text-slate-900",
  error: "border-red-200 bg-red-50 text-red-900",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState>({
    open: false,
    title: "",
    description: undefined,
    variant: "info",
  });

  const showToast = ({
    title,
    description,
    variant = "info",
  }: ToastPayload) => {
    setToast({ open: true, title, description, variant });
  };

  const value = useMemo(() => ({ showToast }), []);

  return (
    <ToastContext.Provider value={value}>
      <Toast.Provider duration={2500} swipeDirection="right">
        {children}

        <Toast.Root
          open={toast.open}
          onOpenChange={(open) => setToast((prev) => ({ ...prev, open }))}
          className={`w-[320px] rounded-xl border px-4 py-3 shadow-lg ${toastVariantClasses[toast.variant]}`}
        >
          <Toast.Title className="text-sm font-semibold">
            {toast.title}
          </Toast.Title>
          {toast.description ? (
            <Toast.Description className="mt-1 text-xs opacity-90">
              {toast.description}
            </Toast.Description>
          ) : null}
        </Toast.Root>

        <Toast.Viewport className="fixed right-4 bottom-4 z-50 flex w-[calc(100vw-2rem)] max-w-90 list-none outline-none" />
      </Toast.Provider>
    </ToastContext.Provider>
  );
}
