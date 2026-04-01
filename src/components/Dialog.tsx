import * as DialogRadix from "@radix-ui/react-dialog";
import type { ReactNode } from "react";
import { Button } from "./Button";

type DialogProps = {
  triggerText: string;
  title: string;
  open?: boolean;
  setModalOpen?: (open: boolean) => void;
  children?: ReactNode;
};

export function Dialog({
  triggerText,
  title,
  open,
  setModalOpen,
  children,
}: DialogProps) {
  return (
    <DialogRadix.Root open={open} onOpenChange={setModalOpen}>
      <DialogRadix.Trigger asChild>
        <Button variant="primary">{triggerText}</Button>
      </DialogRadix.Trigger>

      <DialogRadix.Portal>
        <DialogRadix.Overlay className="fixed inset-0 bg-gray-900/65 data-[state=closed]:animate-out data-[state=open]:animate-in" />

        <DialogRadix.Content
          aria-describedby={undefined}
          className="fixed top-1/2 left-1/2 w-[min(90vw,440px)] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-5 shadow-2xl outline-none data-[state=closed]:animate-out data-[state=open]:animate-in"
        >
          <DialogRadix.Close asChild>
            <button
              type="button"
              aria-label="Fechar"
              className="absolute top-3 right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-lg font-bold text-purple-900 transition hover:text-purple-800"
            >
              x
            </button>
          </DialogRadix.Close>

          <DialogRadix.Title className="m-0 text-lg font-bold text-purple-900">
            {title}
          </DialogRadix.Title>

          <div className="my-4 text-purple-800">{children}</div>
        </DialogRadix.Content>
      </DialogRadix.Portal>
    </DialogRadix.Root>
  );
}
