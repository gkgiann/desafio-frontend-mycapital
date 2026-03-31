import { CARTAS_KEY } from "../constants/carta";
import type { Carta } from "../types/carta";

export const cartasService = {
  buscarCartas(): Carta[] {
    const cartas = localStorage.getItem(CARTAS_KEY);

    return cartas ? JSON.parse(cartas) : [];
  },

  salvarCartas(cartas: Carta[]) {
    localStorage.setItem(CARTAS_KEY, JSON.stringify(cartas));
  },

  removerTodasCartas() {
    localStorage.removeItem(CARTAS_KEY);
  },
};
