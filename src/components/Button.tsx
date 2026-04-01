import type { ButtonHTMLAttributes } from "react";

const variantClasses = {
  primary:
    "cursor-pointer rounded-lg bg-purple-900 px-3 py-2 text-sm font-semibold text-purple-50 transition hover:bg-purple-800",
  outlined:
    "cursor-pointer rounded-lg bg-purple-100 px-3 py-2 text-sm font-medium text-purple-700 transition hover:bg-purple-200",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outlined";
};

export function Button({
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return <button className={variantClasses[variant]} type={type} {...props} />;
}
