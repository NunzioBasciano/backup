import { TailwindProps, WithChildren } from "@/types";
import Image from "next/image";

export interface DashboardInfoCardProps extends TailwindProps, WithChildren {
  title: string;
  subtitle: string;
  underlineTitle?: boolean;
  iconTitle?: any;
  CountComponent?: any;
}

export const DashboardInfoCard = ({
  className,
  children,
  title,
  subtitle,
  underlineTitle,
  iconTitle,
  CountComponent,
}: DashboardInfoCardProps) => {
  return (
    <div
      className={
        "p-5 bg-white border-[1px] border-grey-blue rounded flex flex-col justify-between h-full " +
        className
      }
    >
      <div>
        <div className="mb-2 flex items-center">
          {iconTitle ? (
            <Image
              src={iconTitle}
              width={16}
              height={16}
              className="mr-1.5"
              alt=""
            />
          ) : null}
          <h6 className="text-base font-semibold first-letter:uppercase">
            {title}
          </h6>
        </div>
        {underlineTitle ? (
          <div className="w-full h-0 border-t-[1px] border-grey-blue border-dashed mb-2" />
        ) : null}
        <p className="text-sm text-grey-dark first-letter:uppercase mb-4">
          {subtitle}
        </p>
        {CountComponent ? <CountComponent /> : null}
      </div>

      <div className="mt-10">{children}</div>
    </div>
  );
};
