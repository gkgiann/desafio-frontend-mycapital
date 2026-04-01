import { createContext } from "react";
import type { Carta, CartaForm } from "../types/carta";

export type CartasContextValue = {
  cartas: Carta[];
  criarCarta: (novaCarta: CartaForm) => void;
  editarCarta: (id: number, cartaAtualizada: Carta) => void;
  excluirCarta: (id: number) => void;
  limparCartas: () => void;
};

export const CartasContext = createContext<CartasContextValue | undefined>(
  undefined,
);
