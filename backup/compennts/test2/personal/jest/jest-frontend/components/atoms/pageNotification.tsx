import NotificationsActive from "@/public/svg/notifications_active.svg";
import { TailwindProps } from "@/types";

export interface PageNotificationsProps extends TailwindProps {
  message: string;
  description?: string;
  Icon?: any;
  iconSpin?: boolean;
  color: string;
}

export const PageNotification = ({
  className,
  message,
  description,
  Icon,
  iconSpin,
  color,
}: PageNotificationsProps) => {
  return (
    <div
      className={
        `overflow-hidden relative border-[1px] border-grey-blue rounded px-5 py-3 bg-white flex items-center ` +
        className
      }
    >
      <div
        className={`absolute left-[5px] top-[5px] w-[2px] rounded-full bg-${color}`}
        style={{ height: "calc(100% - 10px)" }}
      ></div>
      <div className="bg-grey-blue p-1.5 rounded w-fit mr-2.5">
        {Icon ? (
          <Icon
            className={`h-4 w-4 fill-black ${iconSpin ? "animate-spin" : ""} `}
          />
        ) : (
          <NotificationsActive
            className={`h-4 w-4 fill-grey-dark ${
              iconSpin ? "animate-spin" : ""
            } `}
          />
        )}
      </div>
      <div>
        <span className="block text-sm font-semibold truncate">{message}</span>
        <span className="block text-xs font-medium text-grey-dark">
          {description}
        </span>
      </div>
    </div>
  );
};
