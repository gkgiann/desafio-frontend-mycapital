import type { ButtonHTMLAttributes } from "react";

type ButtonFilterProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  ativo: boolean;
};

export function ButtonFilter({ ativo, ...props }: ButtonFilterProps) {
  const className = ativo
    ? "border-purple-300 bg-purple-100 text-purple-800"
    : "border-slate-300 bg-white text-purple-700 hover:border-slate-400 hover:bg-white";

  return (
    <button
      className={
        "cursor-pointer rounded-lg border px-3 py-1.5 text-sm transition " +
        className
      }
      type="button"
      aria-pressed={ativo}
      {...props}
    />
  );
}
