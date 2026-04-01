import { createContext } from "react";

export type ToastVariant = "success" | "info" | "error";

export type ToastPayload = {
  title: string;
  description?: string;
  variant?: ToastVariant;
};

export type ToastContextValue = {
  showToast: (payload: ToastPayload) => void;
};

export const ToastContext = createContext<ToastContextValue | undefined>(
  undefined,
);
