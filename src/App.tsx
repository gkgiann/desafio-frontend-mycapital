import { useState } from "react";
import { CLASSES, TIPOS } from "./constants/carta";
import { useCartas } from "./hooks/useCartas";
import { useToast } from "./contexts/ToastContext";
import type {
  CartaForm,
  ClasseCarta,
  FiltrosCartas,
  TipoCarta,
} from "./types/carta";
import { Header } from "./components/Header";
import { ButtonFilter } from "./components/ButtonFilter";
import { Card } from "./components/Card";

function App() {
  const { cartas, editarCarta, excluirCarta } = useCartas();
  const { showToast } = useToast();

  const handleEditarCarta = (id: number, cartaAtualizada: CartaForm) => {
    editarCarta(id, { ...cartaAtualizada, id });

    showToast({
      title: "Carta atualizada",
      description: `${cartaAtualizada.nome} foi atualizada com sucesso.`,
      variant: "success",
    });
  };

  const handleExcluirCarta = (id: number) => {
    const carta = cartas.find((item) => item.id === id);

    excluirCarta(id);

    showToast({
      title: "Carta removida",
      description: carta
        ? `${carta.nome} foi removida do deck.`
        : "A carta foi removida do deck.",
      variant: "info",
    });
  };

  const [filtros, setFiltros] = useState<FiltrosCartas>({
    nome: "",
    tipos: [],
    classes: [],
  });

  const toogleTipo = (tipo: TipoCarta) => {
    setFiltros((filtrosSelecionados) =>
      filtrosSelecionados.tipos.includes(tipo)
        ? {
            ...filtrosSelecionados,
            tipos: filtrosSelecionados.tipos.filter((item) => item !== tipo),
          }
        : {
            ...filtrosSelecionados,
            tipos: [...filtrosSelecionados.tipos, tipo],
          },
    );
  };

  const toogleClasse = (classe: ClasseCarta) => {
    setFiltros((filtrosSelecionados) =>
      filtrosSelecionados.classes.includes(classe)
        ? {
            ...filtrosSelecionados,
            classes: filtrosSelecionados.classes.filter(
              (item) => item !== classe,
            ),
          }
        : {
            ...filtrosSelecionados,
            classes: [...filtrosSelecionados.classes, classe],
          },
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

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm backdrop-blur md:p-5">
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
                placeholder="Ex.: Ragnaros, o Senhor do Fogo"
                value={filtros.nome}
                onChange={(event) =>
                  setFiltros({ ...filtros, nome: event.target.value })
                }
              />
            </div>

            <div className="lg:col-span-4">
              <span className="mb-1 block text-sm font-medium">Tipo</span>
              <div className="flex flex-wrap gap-2">
                {TIPOS.map((tipo) => {
                  const ativo = filtros.tipos.includes(tipo);

                  return (
                    <ButtonFilter
                      key={tipo}
                      ativo={ativo}
                      onClick={() => toogleTipo(tipo)}
                    >
                      {tipo}
                    </ButtonFilter>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="mb-1 block text-sm font-medium">Classe</span>
              <div className="flex flex-wrap gap-2">
                {CLASSES.map((classe) => {
                  const ativo = filtros.classes.includes(classe);

                  return (
                    <ButtonFilter
                      key={classe}
                      ativo={ativo}
                      onClick={() => toogleClasse(classe)}
                    >
                      {classe}
                    </ButtonFilter>
                  );
                })}
              </div>
            </div>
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
                <Card
                  key={carta.id}
                  carta={carta}
                  onEditar={handleEditarCarta}
                  onExcluir={handleExcluirCarta}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;
