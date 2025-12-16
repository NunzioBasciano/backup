import { AddButton, ExportDoc, ExportInvoices } from "@/components";
import { LABELS } from "@/constants";
import Cancel from "@/public/svg/cancel.svg";
import Logout from "@/public/svg/logout.svg";
import Search from "@/public/svg/search.svg";
import Settings from "@/public/svg/settings.svg";
import { UsersProps, WithChildren } from "@/types";
import * as Avatar from "@radix-ui/react-avatar";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useDebounce, useEffectOnce } from "usehooks-ts";
export interface PageHeaderProps extends WithChildren {
  title: string;
  userData?: UsersProps;
  inPage?: boolean;
}

export const PageHeader = ({
  children,
  title,
  userData,
  inPage,
}: PageHeaderProps) => {
  const pathname = usePathname();

  const [addHidden, setAddHidden] = useState(false);
  const [searchEnabled, setSearchEnabled] = useState(false);
  const [expInvoicesEnabled, setExpInvoicesEnabled] = useState(false);
  const [expDocEnabled, setExpDocEnabled] = useState(false);

  const [searchText, setSearchText] = useState("");
  const debouncedValue = useDebounce<string | undefined>(searchText, 500);

  const [pdf, setPdf] = useState(false);
  const [xml, setXml] = useState(false);
  const [csv, setCsv] = useState(false);
  const [xls, setXls] = useState(false);

  const [loading, setLoading] = useState(false);

  const handleAddButton = new CustomEvent("item:add");
  const changeSearchText = new CustomEvent("search:change", {
    detail: searchText,
  });
  const expInvoices = new CustomEvent("exp:invoices", {
    detail: { pdf: pdf, xml: xml, csv: csv },
  });

  const expDoc = new CustomEvent("exp:doc", {
    detail: { csv: csv, xls: xls },
  });

  useEffect(() => {
    setAddHidden(
      pathname === "/" ||
        pathname === "/settings" ||
        pathname?.includes("/management-control") ||
        pathname?.includes("/viewer") ||
        pathname === "/invoices/new" ||
        pathname === "/services/new" ||
        pathname === "/master-data/1/new" ||
        pathname === "/master-data/2/new" ||
        pathname === "/master-data/3/new" ||
        pathname === "/import-tes" ||
        pathname?.includes("/credit-note")
    );

    setSearchEnabled(
      pathname === "/invoices" ||
        pathname === "/services" ||
        pathname === "/master-data"
    );
    setExpInvoicesEnabled(
      pathname === "/invoices" || pathname?.includes("/viewer") ? true : false
    );
    setExpDocEnabled(pathname === "/services" || pathname === "/master-data");
    setSearchText("");

    setPdf(false);
    setXml(false);
    setCsv(false);
    setXls(false);
  }, [pathname]);

  useEffect(() => {
    window.dispatchEvent(changeSearchText);
  }, [debouncedValue]);

  useEffectOnce(() => {
    window.addEventListener("exp:loading-enabled", (e: any) => {
      setLoading(true);
    });
    window.addEventListener("exp:loading-disabled", (e: any) => {
      setLoading(false);
    });

    return () => {
      window.removeEventListener("exp:loading-enable", (e: any) => {
        setLoading(true);
      });
      window.removeEventListener("exp:loading-disabled", (e: any) => {
        setLoading(false);
      });
    };
  });

  return (
    <div className="relative min-h-screen">
      <div
        className={`h-header-height sticky ${
          inPage ? "" : "ml-sidebar"
        }  top-0 right-0 flex items-center justify-between px-5 2xl:px-10 bg-white border-b-[1px] border-grey-blue z-10`}
      >
        <div className="flex items-center w-full max-w-[60%]">
          <h1 className="text-xl font-semibold capitalize">{title}</h1>
          {searchEnabled ? (
            <div className="relative ml-14 w-full max-w-[400px]">
              <Search className="w-4 h-4 fill-black absolute left-2.5 top-1/2 translate-y-[-50%]" />
              <input
                // control={control}
                className="w-full border border-1 border-grey-blue rounded py-1.5 px-2.5 pl-[32px] text-sm truncate"
                type="email"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                }}
                placeholder="Cerca..."
                required
              />
              {searchText.length > 0 ? (
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setSearchText("");
                  }}
                >
                  <Cancel className="w-4 h-4 fill-black absolute right-2.5 top-1/2 translate-y-[-50%]" />
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
        <div className="flex items-center">
          <AddButton
            className={`mx-[5px] ${addHidden ? "hidden" : ""}`}
            onClick={() => window.dispatchEvent(handleAddButton)}
          />
          <ExportInvoices
            pdf={pdf}
            setPdf={setPdf}
            xml={xml}
            setXml={setXml}
            csv={csv}
            setCsv={setCsv}
            expInvoices={expInvoices}
            loading={loading}
            className={`mx-[5px] h-fit ${!expInvoicesEnabled ? "hidden" : ""}`}
          />
          <ExportDoc
            csv={csv}
            setCsv={setCsv}
            xls={xls}
            setXls={setXls}
            expDoc={expDoc}
            loading={loading}
            className={`mx-[5px] h-fit ${!expDocEnabled ? "hidden" : ""}`}
          />
          {!addHidden || expInvoicesEnabled ? (
            <div className="bg-grey-blue h-8 w-[1px] mx-[5px]" />
          ) : null}
          {userData ? (
            <DropdownMenu.Root>
              <DropdownMenu.Trigger>
                <Avatar.Root className="inline-flex h-10 w-10 select-none items-center justify-center overflow-hidden rounded-full align-middle mr-2.5 ml-[5px]">
                  <Avatar.Fallback className="flex h-full w-full items-center justify-center bg-red text-white text-sm font-medium">
                    {userData.firstname.charAt(0)}
                    {userData.lastname.charAt(0)}
                  </Avatar.Fallback>
                </Avatar.Root>
                <span className="text-sm font-medium">
                  {userData.firstname} {userData.lastname.charAt(0)}.
                </span>
              </DropdownMenu.Trigger>

              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  sideOffset={20}
                  align="end"
                  className="z-20 w-full bg-white rounded shadow-tooltip p-2.5"
                >
                  <Link
                    href="/settings"
                    className="text-xs font-medium rounded flex items-center justify-between relative p-2 mb-1.5 last:mb-0 select-none data-[disabled]:pointer-events-none outline-none hover:bg-grey-blue"
                  >
                    <span className="capitalize">{LABELS.impostazioni}</span>
                    <Settings className="ml-2 w-[18px] h-[18px] fill-black" />
                  </Link>
                  <DropdownMenu.Item
                    className="text-xs font-medium cursor-pointer rounded flex items-center justify-between relative p-2 mb-1.5 last:mb-0 select-none data-[disabled]:pointer-events-none outline-none hover:bg-grey-blue"
                    onClick={() => signOut()}
                  >
                    <span className="capitalize">{LABELS.logout}</span>
                    <Logout className="ml-2 w-[18px] h-[18px] fill-black" />
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          ) : null}
        </div>
      </div>

      <div>{children}</div>
    </div>
  );
};
