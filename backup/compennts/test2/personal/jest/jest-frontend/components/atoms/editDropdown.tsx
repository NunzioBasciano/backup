import { LABELS } from "@/constants";
import Delete from "@/public/svg/delete.svg";
import EditNote from "@/public/svg/edit_note.svg";
import { TailwindProps } from "@/types";
import * as Dialog from "@radix-ui/react-dialog";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Link from "next/link";
import { Button, DialogPortal } from ".";

export interface EditDropdownProps extends TailwindProps {
  text: React.ReactNode;
  updateUrl: string;
  creditNoteUrl?: string;
  deleteItem: () => void;
  deleteDisabled?: boolean;
}

export const EditDropdown = ({
  className,
  text,
  updateUrl,
  creditNoteUrl,
  deleteItem,
  deleteDisabled,
}: EditDropdownProps) => {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        className={"w-fit " + className}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div className="w-fit text-xs rotate-90">•••</div>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          sideOffset={10}
          align="end"
          className="z-20 w-full bg-white rounded shadow-tooltip p-2.5"
        >
          <Link
            href={updateUrl}
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="text-xs font-medium cursor-pointer rounded flex items-center justify-between relative p-2 mb-1.5 last:mb-0 select-none data-[disabled]:pointer-events-none outline-none hover:bg-grey-blue"
          >
            <span className="capitalize">{LABELS.modifica}</span>
            <EditNote className="ml-2 w-[18px] h-[18px] fill-black" />
          </Link>

          {creditNoteUrl ? (
            <Link
              href={creditNoteUrl}
              onClick={(e) => {
                e.stopPropagation();
              }}
              className="text-xs font-medium cursor-pointer rounded flex items-center justify-between relative p-2 mb-1.5 last:mb-0 select-none data-[disabled]:pointer-events-none outline-none hover:bg-grey-blue"
            >
              <span className="capitalize">{LABELS.genera_nota_di_credito}</span>
              <EditNote className="ml-2 w-[18px] h-[18px] fill-black" />
            </Link>
          ) : null}

          {!deleteDisabled ? (
            <Dialog.Root>
              <Dialog.Trigger
                asChild
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <div className="text-xs font-medium cursor-pointer rounded flex items-center justify-between relative p-2 mb-1.5 last:mb-0 select-none data-[disabled]:pointer-events-none outline-none hover:bg-grey-blue">
                  <span className="capitalize">{LABELS.elimina}</span>
                  <Delete className="ml-2 w-[18px] h-[18px] fill-black" />
                </div>
              </Dialog.Trigger>
              <DialogPortal className="w-[40vw] h-[30vh] max-w-[700px] max-h-[500px]">
                <div
                  className="flex flex-col items-center justify-center h-[calc(100% - 20px)]"
                  style={{ height: "calc(100% - 40px)" }}
                >
                  <div className="first-letter:uppercase text-base w-[80%] text-center">
                    {text}
                  </div>
                  <div className="flex items-center justify-between mt-8 w-[60%]">
                    <Dialog.Close
                      asChild
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                    >
                      <div className="capitalize hover:underline hover:cursor-pointer text-sm text-grey-dark">
                        {LABELS.annulla}
                      </div>
                    </Dialog.Close>
                    <Button
                      type="button"
                      className="w-[100px] ml-2"
                      onClick={(e) => {
                        deleteItem();
                        e.stopPropagation();
                      }}
                    >
                      <span>{LABELS.conferma}</span>
                    </Button>
                  </div>
                </div>
              </DialogPortal>
            </Dialog.Root>
          ) : null}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
