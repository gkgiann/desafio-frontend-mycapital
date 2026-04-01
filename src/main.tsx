import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { CartasProvider } from "./contexts/CartasContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CartasProvider>
      <App />
    </CartasProvider>
  </StrictMode>,
);
