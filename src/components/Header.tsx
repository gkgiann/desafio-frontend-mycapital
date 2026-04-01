import { Dialog } from "./Dialog";

export const Header = () => {
  return (
    <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-exo2 font-bold text-2xl tracking-tight md:text-3xl">
            Gerenciador de cartas
          </h1>
          <p className="mt-1 text-sm text-purple-600">
            Busque, filtre e faça a manutenção do seu próprio deck de batalha.
          </p>
        </div>

        <Dialog
          triggerText="+ Nova carta"
          title="Nova carta"
          description="Formulario de criacao sera adicionado na proxima etapa."
        >
          <p className="text-sm text-purple-700">
            Este dialog esta pronto para receber o formulario de cadastro.
          </p>
        </Dialog>
      </div>
    </header>
  );
};
