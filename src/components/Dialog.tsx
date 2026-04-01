import * as DialogRadix from "@radix-ui/react-dialog";
import type { ReactNode } from "react";

type DialogProps = {
  triggerText: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export function Dialog({
  triggerText,
  title,
  description,
  children,
}: DialogProps) {
  return (
    <DialogRadix.Root>
      <DialogRadix.Trigger asChild>
        <button
          className="cursor-pointer rounded-lg bg-purple-900 px-4 py-2.5 text-sm font-semibold text-purple-50 transition hover:bg-purple-800"
          type="button"
        >
          {triggerText}
        </button>
      </DialogRadix.Trigger>

      <DialogRadix.Portal>
        <DialogRadix.Overlay className="fixed inset-0 bg-gray-900/65 data-[state=closed]:animate-out data-[state=open]:animate-in" />

        <DialogRadix.Content className="fixed top-1/2 left-1/2 w-[min(90vw,440px)] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-5 shadow-2xl outline-none data-[state=closed]:animate-out data-[state=open]:animate-in">
          <DialogRadix.Title className="m-0 text-lg font-bold text-purple-900">
            {title}
          </DialogRadix.Title>

          {description ? (
            <DialogRadix.Description className="mt-2 text-sm text-purple-600">
              {description}
            </DialogRadix.Description>
          ) : null}

          <div className="mt-4 text-purple-800">{children}</div>

          <DialogRadix.Close asChild>
            <button
              className="mt-4 cursor-pointer rounded-lg bg-gray-200 px-3 py-2 text-sm text-gray-900 transition hover:bg-gray-300"
              type="button"
              aria-label="Fechar"
            >
              Fechar
            </button>
          </DialogRadix.Close>
        </DialogRadix.Content>
      </DialogRadix.Portal>
    </DialogRadix.Root>
  );
}
