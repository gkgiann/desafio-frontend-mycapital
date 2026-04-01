import { useEffect, useState } from "react";
import type { Carta } from "../types/carta";
import { cartasService } from "../services/carta";

const gerarId = () => Date.now();

export function useCartas() {
  const [cartas, setCartas] = useState<Carta[]>(() =>
    cartasService.buscarCartas(),
  );

  useEffect(() => {
    cartasService.salvarCartas(cartas);
  }, [cartas]);

  const criarCarta = (novaCarta: Carta) => {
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

  return {
    cartas,
    criarCarta,
    editarCarta,
    excluirCarta,
    limparCartas,
  };
}
