import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { CLASSES, TIPOS } from "../constants/carta";
import { cartaSchema, type CartaForm } from "../types/carta";
import { Button } from "./Button";

type CartaFormProps = {
  onSubmit: (values: CartaForm) => void;
  cartaSelecionada?: CartaForm;
  buttonLabel?: string;
  onSuccess?: () => void;
};

export function CartaForm({
  onSubmit: onSubmitProp,
  cartaSelecionada,
  buttonLabel = "Criar carta",
  onSuccess,
}: CartaFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CartaForm>({
    resolver: zodResolver(cartaSchema),
    defaultValues: cartaSelecionada || {
      nome: "",
      descricao: "",
      custoDeMana: 0,
      ataque: 0,
      defesa: 0,
      tipo: "CRIATURA",
      classe: "QUALQUER",
    },
  });

  const onSubmit = (values: CartaForm) => {
    onSubmitProp(values);
    if (!cartaSelecionada) {
      reset();
    }
    onSuccess?.();
  };

  return (
    <form
      className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2"
      onSubmit={handleSubmit(onSubmit)}
    >
      <label className="block text-sm">
        <span className="mb-1 block font-medium">Nome</span>
        <input
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-purple-400"
          placeholder="Ex.: Ragnaros, o Senhor do Fogo"
          {...register("nome")}
        />
        {errors.nome ? (
          <span className="mt-1 block text-xs text-red-600">
            {errors.nome.message}
          </span>
        ) : null}
      </label>

      <label className="block text-sm">
        <span className="mb-1 block font-medium">Custo de mana</span>
        <input
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-purple-400"
          type="number"
          {...register("custoDeMana", { valueAsNumber: true })}
        />
        {errors.custoDeMana ? (
          <span className="mt-1 block text-xs text-red-600">
            {errors.custoDeMana.message}
          </span>
        ) : null}
      </label>

      <label className="md:col-span-2 block text-sm">
        <span className="mb-1 block font-medium">Descrição</span>
        <textarea
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-purple-400"
          rows={3}
          placeholder="Descreva o efeito da carta"
          {...register("descricao")}
        />
        {errors.descricao ? (
          <span className="mt-1 block text-xs text-red-600">
            {errors.descricao.message}
          </span>
        ) : null}
      </label>

      <label className="block text-sm">
        <span className="mb-1 block font-medium">Ataque</span>
        <input
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-purple-400"
          type="number"
          {...register("ataque", { valueAsNumber: true })}
        />
        {errors.ataque ? (
          <span className="mt-1 block text-xs text-red-600">
            {errors.ataque.message}
          </span>
        ) : null}
      </label>

      <label className="block text-sm">
        <span className="mb-1 block font-medium">Defesa</span>
        <input
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-purple-400"
          type="number"
          {...register("defesa", { valueAsNumber: true })}
        />
        {errors.defesa ? (
          <span className="mt-1 block text-xs text-red-600">
            {errors.defesa.message}
          </span>
        ) : null}
      </label>

      <label className="block text-sm">
        <span className="mb-1 block font-medium">Tipo</span>
        <select
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-purple-400"
          {...register("tipo")}
        >
          {TIPOS.map((tipo) => (
            <option key={tipo} value={tipo}>
              {tipo}
            </option>
          ))}
        </select>
        {errors.tipo ? (
          <span className="mt-1 block text-xs text-red-600">
            {errors.tipo.message}
          </span>
        ) : null}
      </label>

      <label className="block text-sm">
        <span className="mb-1 block font-medium">Classe</span>
        <select
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-purple-400"
          {...register("classe")}
        >
          {CLASSES.map((classe) => (
            <option key={classe} value={classe}>
              {classe}
            </option>
          ))}
        </select>
        {errors.classe ? (
          <span className="mt-1 block text-xs text-red-600">
            {errors.classe.message}
          </span>
        ) : null}
      </label>

      <div className="md:col-span-2 mt-1">
        <Button type="submit" disabled={isSubmitting}>
          {buttonLabel}
        </Button>
      </div>
    </form>
  );
}
