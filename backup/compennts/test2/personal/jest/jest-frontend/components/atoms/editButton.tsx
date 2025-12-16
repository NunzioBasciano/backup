import EditNote from "@/public/svg/edit_note.svg";
import { TailwindProps } from "@/types";
import { useRouter } from "next/navigation";

export interface EditButtonProps extends TailwindProps {
  href: string;
}

export const EditButton = ({ className, href }: EditButtonProps) => {
  const route = useRouter();
  return (
    <div
      tabIndex={0}
      className={
        "absolute right-2 hover:bg-grey-blue rounded p-1 border-[1px] border-grey-blue hover:cursor-pointer " +
        className
      }
      onClick={(e) => {
        e.stopPropagation();
        route.push(href);
      }}
    >
      <EditNote className="w-[18px] h-[18px] fill-black" />
    </div>
  );
};
