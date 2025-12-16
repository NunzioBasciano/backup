import Close from "@/public/svg/close.svg";
import { TailwindProps, WithChildren } from "@/types";
import * as Dialog from "@radix-ui/react-dialog";

export interface DialogPortalProps extends TailwindProps, WithChildren {
  title?: string;
  heading?: boolean;
}

export const DialogPortal = ({
  className,
  children,
  title,
  heading,
}: DialogPortalProps) => {
  return (
    <Dialog.Portal>
      <Dialog.Overlay
        onClick={(e) => {
          e.stopPropagation();
        }}
        className="z-40 bg-black opacity-25 data-[state=open]:animate-overlayShow data-[state=closed]:animate-overlayHide fixed inset-0"
      />
      <Dialog.Content
        className={
          "overflow-auto data-[state=open]:animate-contentShow data-[state=closed]:animate-contentHide fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] rounded-[6px] bg-white px-5 pb-5 shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] focus:outline-none " +
          className
        }
        style={{ zIndex: "50" }}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div
          className={`sticky top-0 z-10 flex justify-between items-start ${
            heading ? "bg-white py-5" : "pt-5"
          }`}
        >
          <Dialog.Title className="text-lg font-medium first-letter:uppercase">
            {title}
          </Dialog.Title>
          <Dialog.Close
            asChild
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <button aria-label="Close">
              <Close className="fill-grey-dark w-5 h-5 min-w-[20px] min-h-[20px]" />
            </button>
          </Dialog.Close>
        </div>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  );
};
