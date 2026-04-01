import z from "zod";
import { CLASSES, TIPOS } from "../constants/carta";

export const cartaSchema = z.object({
  nome: z.string().trim().min(2, "Nome deve ter ao menos 2 caracteres"),
  descricao: z
    .string()
    .trim()
    .min(5, "Descrição deve ter ao menos 5 caracteres"),
  custoDeMana: z
    .number({ error: "Informe o custo de mana" })
    .int("Custo de mana deve ser inteiro")
    .min(0, "Custo de mana não pode ser negativo")
    .max(10, "Custo de mana máximo: 10"),
  ataque: z
    .number({ error: "Informe o ataque" })
    .int("Ataque deve ser inteiro")
    .min(0, "Ataque não pode ser negativo")
    .max(10, "Ataque máximo: 10"),
  defesa: z
    .number({ error: "Informe a defesa" })
    .int("Defesa deve ser inteiro")
    .min(0, "Defesa não pode ser negativa")
    .max(10, "Defesa máxima: 10"),
  tipo: z.enum(TIPOS),
  classe: z.enum(CLASSES),
});

export type CartaForm = z.infer<typeof cartaSchema>;
export type TipoCarta = CartaForm["tipo"];
export type ClasseCarta = CartaForm["classe"];

export type Carta = CartaForm & {
  id: number;
};

export interface FiltrosCartas {
  nome: string;
  classes: Array<ClasseCarta>;
  tipos: Array<TipoCarta>;
}
