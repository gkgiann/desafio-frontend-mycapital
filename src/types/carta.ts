export type ClasseCarta =
  | "MAGO"
  | "PALADINO"
  | "CACADOR"
  | "DRUIDA"
  | "QUALQUER";
export type TipoCarta = "MAGIA" | "CRIATURA";

export interface Carta {
  id: number;
  nome: string;
  descricao: string;
  ataque: number;
  defesa: number;
  custoDeMana: number;
  tipo: TipoCarta;
  classe: ClasseCarta;
}

export interface FiltrosCartas {
  nome: string;
  classes: Array<ClasseCarta | "TODAS">;
  tipos: Array<TipoCarta | "TODOS">;
}
