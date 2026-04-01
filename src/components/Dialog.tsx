import * as DialogRadix from "@radix-ui/react-dialog";
import type { ReactNode } from "react";
import { Button } from "./Button";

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
        <Button variant="primary">{triggerText}</Button>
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

          <div className="my-4 text-purple-800">{children}</div>

          <DialogRadix.Close asChild>
            <Button variant="outlined" aria-label="Fechar">
              Fechar
            </Button>
          </DialogRadix.Close>
        </DialogRadix.Content>
      </DialogRadix.Portal>
    </DialogRadix.Root>
  );
}
