import { Checkbox, FilterListing, TagLabel } from "@/components";
import { ASC_ORDER, DESC_ORDER } from "@/constants";
import ArrowDropUp from "@/public/svg/arrow_drop_up.svg";
import { TailwindProps, WithChildren } from "@/types";
import * as Tabs from "@radix-ui/react-tabs";
import { Session } from "next-auth";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

export interface OrderProps {
  label: string;
  orderby: string;
  defaultOrder: string;
  column_value: number;
  order_enable: boolean;
}

export interface TabsProps {
  label: string;
  value: string;
  total?: number;
  ordersBy: OrderProps[];
  currentOrderBy: string;
  setCurrentOrder: (value: string, order: string) => void;
}

export interface TabListingProps extends TailwindProps, WithChildren {
  currentTab: string;
  setCurrentTab: (value: SetStateAction<string>) => void;
  tabs: TabsProps[];
  session?: Session;
  sticky?: boolean;
  background?: string;
  orderStyle?: string;
  enabledFilter?: boolean;
  mestiere?: string;
  set_mestiere?: (value?: string) => void;
  macro_job?: number;
  set_macro_job?: (value?: number) => void;
  micro_job?: number;
  set_micro_job?: (value?: number) => void;
  city?: string;
  set_city?: (value?: string) => void;
  labels?: (string | undefined)[];
  set_labels?: (value?: (string | undefined)[]) => void;
  tags?: (number | undefined)[];
  set_tags?: (value?: (number | undefined)[]) => void;
  count?: number;
  setChecked?: (value: boolean) => void;
}

export const TabListing = ({
  className,
  children,
  tabs,
  currentTab,
  setCurrentTab,
  session,
  sticky,
  orderStyle,
  background,
  enabledFilter,
  mestiere,
  set_mestiere,
  macro_job,
  set_macro_job,
  micro_job,
  set_micro_job,
  city,
  set_city,
  labels,
  set_labels,
  tags,
  set_tags,
  count,
  setChecked,
}: TabListingProps) => {
  return (
    <Tabs.Root defaultValue={currentTab} className={"text-sm " + className}>
      <>
        {tabs.length > 1 ? (
          <Tabs.List
            className={`mb-8 border-b-[1px] border-grey-blue font-medium flex items-center justify-between ${
              sticky ? "sticky top-header-height" : ""
            } bg-grey-light z-[5]`}
          >
            <div>
              {tabs.map((tab, key) => (
                <Tabs.Trigger
                  key={key}
                  value={tab.value}
                  className="group mr-10 py-2.5 px-2 border-b-[1px] translate-y-[1px] hover:border-red data-[state=active]:border-red data-[state=inactive]:text-grey-dark"
                  onClick={() => setCurrentTab(tab.value)}
                >
                  <div className="flex items-center">
                    <span className="first-letter:uppercase mr-2.5">
                      {tab.label}
                    </span>
                    <TagLabel className="group-data-[state=active]:bg-red group-data-[state=active]:text-white">
                      {tab.total ?? "•••"}
                    </TagLabel>
                  </div>
                </Tabs.Trigger>
              ))}
            </div>
            {enabledFilter &&
            set_mestiere &&
            set_macro_job &&
            set_micro_job &&
            set_city &&
            set_tags &&
            set_labels ? (
              <div className="flex items-center">
                {/* <span className="block mr-2">{count} {LABELS.filter_res}</span> */}
                <FilterListing
                  className="mr-2"
                  mestiere={mestiere}
                  set_mestiere={set_mestiere}
                  macro_job={macro_job}
                  set_macro_job={set_macro_job}
                  micro_job={micro_job}
                  set_micro_job={set_micro_job}
                  city={city}
                  set_city={set_city}
                  labels={labels}
                  set_labels={set_labels}
                  tags={tags}
                  set_tags={set_tags}
                />
              </div>
            ) : null}
          </Tabs.List>
        ) : null}

        {tabs.map((tab, key) => (
          <OrderListing
            key={key}
            tab={tab}
            currentTab={currentTab}
            session={session}
            setChecked={setChecked}
            className={` z-[5] ${sticky ? "sticky" : ""} ${
              background ? "bg-" + background : "bg-grey-light"
            } ${orderStyle ? orderStyle : "top-[7rem]"} `}
          />
        ))}
      </>

      {children}
    </Tabs.Root>
  );
};

export interface OrderListingProps extends TailwindProps {
  tab: TabsProps;
  session?: Session;
  currentTab: string;
  setChecked?: (value: boolean) => void;
}

export const OrderListing = ({
  className,
  tab,
  currentTab,
  session,
  setChecked,
}: OrderListingProps) => {
  const [isChecked, setIsChecked] = useState(false);

  const setDefaultOrderArray = () => {
    return tab.ordersBy.map((orderBy) => {
      return orderBy.defaultOrder;
    });
  };

  const [ordersArray, setOrdersArray] = useState(setDefaultOrderArray());

  useEffect(() => {
    setOrdersArray(setDefaultOrderArray());
  }, [session]);

  useEffect(() => {
    setIsChecked(false);
    setChecked ? setChecked(false) : null;
  }, [session, tab]);

  useEffect(() => {
    setIsChecked(false);
    setChecked ? setChecked(false) : null;
    window.scrollTo(0, 0);
  }, [currentTab]);

  return (
    <Tabs.Content value={tab.value} className={className}>
      {setChecked ? (
        <Checkbox
          id={"check all"}
          className="absolute left-2 bottom-3"
          checked={isChecked}
          onCheckedChange={(value) => {
            setChecked(value);
            setIsChecked(value);
          }}
        />
      ) : null}
      <div
        className={`grid grid-cols-12 gap-6 py-2.5 ${
          setChecked ? "px-10" : "pl-2.5 pr-10"
        } border-b-[1px] border-grey-blue text-xs`}
      >
        {tab.ordersBy.map((column, key) => (
          <OrderItemListing
            key={key}
            index={key}
            item={column}
            tab={tab}
            ordersArray={ordersArray}
            setOrdersArray={setOrdersArray}
          />
        ))}
      </div>
    </Tabs.Content>
  );
};

export interface OrderItemListingProps extends TailwindProps {
  index: number;
  item: OrderProps;
  tab: TabsProps;
  ordersArray: string[];
  setOrdersArray: Dispatch<SetStateAction<string[]>>;
}

export const OrderItemListing = ({
  className,
  index,
  item,
  tab,
  ordersArray,
  setOrdersArray,
}: OrderItemListingProps) => {
  const pushOrders = (newOrder: string) => {
    return ordersArray.map((order, i) => {
      if (i === index) {
        return newOrder;
      } else {
        return order;
      }
    });
  };

  return item.order_enable ? (
    <button
      className={
        `group truncate col-span-${
          item.column_value
        } uppercase font-medium text-start max-w-fit flex items-center ${
          tab.currentOrderBy === item.orderby && tab.total !== 0
            ? "text-black"
            : "text-grey-dark"
        } ` + className
      }
      style={{ gridColumn: `span ${item.column_value}` }}
      onClick={() => {
        if (tab.currentOrderBy === item.orderby) {
          if (ordersArray[index] === ASC_ORDER) {
            tab.setCurrentOrder(item.orderby, DESC_ORDER);
            setOrdersArray(pushOrders(DESC_ORDER));
          } else {
            tab.setCurrentOrder(item.orderby, ASC_ORDER);
            setOrdersArray(pushOrders(ASC_ORDER));
          }
        } else {
          tab.setCurrentOrder(item.orderby, ASC_ORDER);
          setOrdersArray(pushOrders(ASC_ORDER));
        }
      }}
      disabled={!item.order_enable || tab.total === 0}
    >
      <span className="block truncate">{item.label}</span>
      <ArrowDropUp
        className={`w-5 h-5 ${
          tab.currentOrderBy === item.orderby &&
          tab.total !== 0 &&
          ordersArray[index] === DESC_ORDER
            ? "fill-black"
            : tab.currentOrderBy === item.orderby && tab.total !== 0
            ? "rotate-180 fill-black"
            : "fill-grey-dark"
        } `}
      />
    </button>
  ) : (
    <div
      className={`col-span-${item.column_value} text-grey-dark uppercase font-medium text-start max-w-fit flex items-center truncate`}
      style={{ gridColumn: `span ${item.column_value}` }}
    >
      <span className=" block truncate">{item.label}</span>
    </div>
  );
};
