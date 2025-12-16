import { WithChildren } from "@/types";
import * as TooltipR from "@radix-ui/react-tooltip";

export interface TooltipProps extends WithChildren {
  text: string;
  collisionElement?: Element | null;
}

export const Tooltip = ({ children, text, collisionElement }: TooltipProps) => {
  return (
    <TooltipR.Provider delayDuration={500}>
      <TooltipR.Root>
        <TooltipR.Trigger asChild>{children}</TooltipR.Trigger>
        <TooltipR.Portal>
          <TooltipR.Content
            className="max-w-[300px] bg-black text-grey-light text-xs data-[state=delayed-open]:data-[side=top]:animate-slideDownAndFade data-[state=delayed-open]:data-[side=right]:animate-slideLeftAndFade data-[state=delayed-open]:data-[side=left]:animate-slideRightAndFade data-[state=delayed-open]:data-[side=bottom]:animate-slideUpAndFade select-none rounded px-[15px] py-[10px] shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] will-change-[transform,opacity]"
            sideOffset={5}
            collisionBoundary={collisionElement}
          >
            {text}
            <TooltipR.Arrow className="fill-black" />
          </TooltipR.Content>
        </TooltipR.Portal>
      </TooltipR.Root>
    </TooltipR.Provider>
  );
};
