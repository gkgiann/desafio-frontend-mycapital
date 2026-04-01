import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { cartasService } from "../services/carta";
import type { Carta } from "../types/carta";

const gerarId = () => Date.now();

type CartasContextValue = {
  cartas: Carta[];
  criarCarta: (novaCarta: Omit<Carta, "id">) => void;
  editarCarta: (id: number, cartaAtualizada: Carta) => void;
  excluirCarta: (id: number) => void;
  limparCartas: () => void;
};

const CartasContext = createContext<CartasContextValue | undefined>(undefined);

export function CartasProvider({ children }: { children: ReactNode }) {
  const [cartas, setCartas] = useState<Carta[]>(() =>
    cartasService.buscarCartas(),
  );

  useEffect(() => {
    cartasService.salvarCartas(cartas);
  }, [cartas]);

  const criarCarta = (novaCarta: Omit<Carta, "id">) => {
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

export function useCartasContext() {
  const context = useContext(CartasContext);

  if (!context) {
    throw new Error("useCartasContext deve ser usado dentro de CartasProvider");
  }

  return context;
}
