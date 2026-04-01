import { useContext } from "react";
import { CartasContext } from "../contexts/CartasContext";

export function useCartas() {
  const context = useContext(CartasContext);

  if (!context) {
    throw new Error("useCartasContext deve ser usado dentro de CartasProvider");
  }

  return context;
}
