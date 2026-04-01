import { useState } from "react";
import { CLASSES, TIPOS } from "./constants/carta";
import { Dialog } from "./components/Dialog";
import { useCartas } from "./hooks/useCartas";
import type { ClasseCarta, FiltrosCartas, TipoCarta } from "./types/carta";
import { Header } from "./components/Header";

function App() {
  const { cartas, excluirCarta } = useCartas();
  const [filtros, setFiltros] = useState<FiltrosCartas>({
    nome: "",
    tipos: [],
    classes: [],
  });

  const toogleTipo = (tipo: TipoCarta) => {
    setFiltros((estado) =>
      estado.tipos.includes(tipo)
        ? { ...estado, tipos: estado.tipos.filter((item) => item !== tipo) }
        : { ...estado, tipos: [...estado.tipos, tipo] },
    );
  };

  const toogleClasse = (classe: ClasseCarta) => {
    setFiltros((estado) =>
      estado.classes.includes(classe)
        ? {
            ...estado,
            classes: estado.classes.filter((item) => item !== classe),
          }
        : { ...estado, classes: [...estado.classes, classe] },
    );
  };

  const cartasFiltradas = cartas.filter((carta) => {
    const nomeValido = carta.nome
      .toLowerCase()
      .includes(filtros.nome.trim().toLowerCase());

    const tipoValido =
      filtros.tipos.length === 0 || filtros.tipos.includes(carta.tipo);

    const classeValida =
      filtros.classes.length === 0 || filtros.classes.includes(carta.classe);

    return nomeValido && tipoValido && classeValida;
  });

  return (
    <main className="min-h-screen px-4 py-8 text-purple-900 md:px-8">
      <div className="mx-auto w-full max-w-6xl font-exo2">
        <Header />

        <section className="mt-6 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur md:p-5">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-20 lg:items-start">
            <div className="w-full lg:col-span-9">
              <label
                htmlFor="busca-nome"
                className="mb-1 block text-sm font-medium"
              >
                Buscar por nome
              </label>
              <input
                id="busca-nome"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-0 transition placeholder:text-purple-400 focus:border-purple-400"
                placeholder="Ex.: Bola de Fogo"
                value={filtros.nome}
                onChange={(event) =>
                  setFiltros({ ...filtros, nome: event.target.value })
                }
              />
            </div>

            <fieldset className="lg:col-span-4">
              <legend className="mb-1 block text-sm font-medium">Tipo</legend>
              <div className="flex flex-wrap gap-2">
                {TIPOS.map((tipo) => {
                  const ativo = filtros.tipos.includes(tipo);

                  return (
                    <button
                      key={tipo}
                      type="button"
                      onClick={() => toogleTipo(tipo)}
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 text-sm transition ${
                        ativo
                          ? "border-purple-300 bg-purple-100 text-purple-800"
                          : "border-slate-300 bg-white text-purple-700 hover:border-slate-400"
                      }`}
                      aria-pressed={ativo}
                    >
                      {tipo}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="lg:col-span-7">
              <legend className="mb-1 block text-sm font-medium">Classe</legend>
              <div className="flex flex-wrap gap-2">
                {CLASSES.map((classe) => {
                  const ativo = filtros.classes.includes(classe);

                  return (
                    <button
                      key={classe}
                      type="button"
                      onClick={() => toogleClasse(classe)}
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 text-sm transition ${
                        ativo
                          ? "border-purple-300 bg-purple-100 text-purple-800"
                          : "border-slate-300 bg-white text-purple-700 hover:border-slate-400"
                      }`}
                      aria-pressed={ativo}
                    >
                      {classe}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>
        </section>

        <section className="mt-6">
          {cartasFiltradas.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-purple-600">
              Nenhuma carta encontrada.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {cartasFiltradas.map((carta) => (
                <article
                  key={carta.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-exo2 font-bold text-lg leading-tight">
                      {carta.nome}
                    </h2>
                    <span className="rounded-full bg-purple-100 px-2.5 py-1 text-xs font-medium text-purple-800">
                      <strong>{carta.custoDeMana}</strong> mana
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-purple-600">
                    {carta.descricao}
                  </p>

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

                  <div className="mt-4 flex items-center gap-2">
                    <Dialog
                      triggerText="Editar"
                      title={`Editar: ${carta.nome}`}
                      description="Formulario de edicao sera adicionado na proxima etapa."
                    >
                      <p className="text-sm text-purple-700">
                        Aqui voce pode conectar o formulario para atualizar a
                        carta.
                      </p>
                    </Dialog>

                    <button
                      type="button"
                      onClick={() => excluirCarta(carta.id)}
                      className="cursor-pointer rounded-lg bg-rose-100 px-3 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-200"
                    >
                      Excluir
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;
