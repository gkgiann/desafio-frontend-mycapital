import { useEffect, useMemo, useState, type ReactNode } from "react";
import { cartasService } from "../services/carta";
import type { Carta, CartaForm } from "../types/carta";
import { CartasContext } from "../contexts/CartasContext";

const gerarId = () => Date.now();

export function CartasProvider({ children }: { children: ReactNode }) {
  const [cartas, setCartas] = useState<Carta[]>(() =>
    cartasService.buscarCartas(),
  );

  useEffect(() => {
    cartasService.salvarCartas(cartas);
  }, [cartas]);

  const criarCarta = (novaCarta: CartaForm) => {
    const carta = { ...novaCarta, id: gerarId() };

    setCartas((estado) => [...estado, carta]);
  };

  const editarCarta = (id: number, cartaAtualizada: Carta) => {
    setCartas((estado) =>
      estado.map((carta) =>
        carta.id === id ? { ...cartaAtualizada, id } : carta,
      ),
    );
  };

  const excluirCarta = (id: number) => {
    setCartas((estado) => estado.filter((carta) => carta.id !== id));
  };

  const limparCartas = () => {
    setCartas([]);
    cartasService.removerTodasCartas();
  };

  const value = useMemo(
    () => ({ cartas, criarCarta, editarCarta, excluirCarta, limparCartas }),
    [cartas],
  );

  return (
    <CartasContext.Provider value={value}>{children}</CartasContext.Provider>
  );
}
