import { useState } from "react";
import { useCartas } from "../hooks/useCartas";
import { useToast } from "../contexts/ToastContext";
import { CartaForm } from "./CartaForm";
import { Dialog } from "./Dialog";

export const Header = () => {
  const { criarCarta } = useCartas();
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);

  const handleCriarCarta = (novaCarta: Parameters<typeof criarCarta>[0]) => {
    criarCarta(novaCarta);
    showToast({
      title: "Carta criada",
      description: `${novaCarta.nome} foi adicionada ao deck.`,
      variant: "success",
    });
    setModalOpen(false);
  };

  return (
    <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-exo2 font-bold text-2xl md:text-3xl">
            Gerenciador de cartas
          </h1>
          <p className="mt-1 text-sm text-purple-600">
            Busque, filtre e faça a manutenção do seu próprio deck de batalha.
          </p>
        </div>

        <Dialog
          triggerText="+ Nova carta"
          title="Nova carta"
          open={modalOpen}
          setModalOpen={setModalOpen}
        >
          <CartaForm
            onSubmit={handleCriarCarta}
            onSuccess={() => setModalOpen(false)}
          />
        </Dialog>
      </div>
    </header>
  );
};
