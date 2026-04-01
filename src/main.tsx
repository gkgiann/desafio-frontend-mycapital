import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { ToastProvider } from "./providers/ToastProvider.tsx";
import { CartasProvider } from "./providers/CartasProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ToastProvider>
      <CartasProvider>
        <App />
      </CartasProvider>
    </ToastProvider>
  </StrictMode>,
);
