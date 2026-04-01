import { useState } from "react";
import { Button } from "./Button";
import { Dialog } from "./Dialog";
import { CartaForm } from "./CartaForm";
import type { Carta } from "../types/carta";
import type { CartaForm as CartaFormType } from "../types/carta";

type CardProps = {
  carta: Carta & { id: number };
  onEditar: (id: number, cartaAtualizada: CartaFormType) => void;
  onExcluir: (id: number) => void;
};

export function Card({ carta, onEditar, onExcluir }: CardProps) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleEditar = (values: CartaFormType) => {
    onEditar(carta.id, values);
    setIsEditModalOpen(false);
  };

  return (
    <div className="h-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-exo2 font-bold text-lg leading-tight">
          {carta.nome}
        </h2>
        <span className="rounded-full bg-purple-100 px-2.5 py-1 text-xs font-medium text-purple-800">
          <strong>{carta.custoDeMana}</strong> mana
        </span>
      </div>

      <p className="mt-2 text-sm text-purple-600">{carta.descricao}</p>

      <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-purple-700">
        <span className="rounded-md bg-slate-100 px-2 py-1">
          Tipo: <strong>{carta.tipo}</strong>
        </span>
        <span className="rounded-md bg-slate-100 px-2 py-1">
          Classe: <strong>{carta.classe}</strong>
        </span>
        <span className="rounded-md bg-slate-100 px-2 py-1">
          Ataque: <strong>{carta.ataque}</strong>
        </span>
        <span className="rounded-md bg-slate-100 px-2 py-1">
          Defesa: <strong>{carta.defesa}</strong>
        </span>
      </div>

      <div className="mt-auto pt-4 flex items-center gap-2">
        <Dialog
          triggerText="Editar"
          title={`Editar: ${carta.nome}`}
          open={isEditModalOpen}
          setModalOpen={setIsEditModalOpen}
        >
          <CartaForm
            cartaSelecionada={carta}
            onSubmit={handleEditar}
            buttonLabel="Salvar mudanças"
            onSuccess={() => setIsEditModalOpen(false)}
          />
        </Dialog>

        <Button
          type="button"
          variant="outlined"
          onClick={() => onExcluir(carta.id)}
        >
          Excluir
        </Button>
      </div>
    </div>
  );
}
