import { LABELS, NAV_LIST_ARRAY } from "@/constants";
import { useParams, usePathname } from "next/navigation";

export const toEuroString = (value: number | string) => {
  if (typeof value === "string") {
    value = parseFloat(value);
  }
  const formatter = new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
  });
  const euroValue = parseFloat(value.toFixed(2));
  return formatter.format(euroValue);
};

export const toStandardDate = (stringDate: string, monthShort?: boolean) => {
  if (stringDate === null) return "";
  const date = new Date(stringDate);
  if (isNaN(date.valueOf())) return "";
  return date.toLocaleString("default", {
    day: "numeric",
    month: monthShort ? "short" : "long",
    year: "numeric",
  });
};

export const toCommonDate = (stringDate: string, monthShort?: boolean) => {
  const date = new Date(stringDate);
  return date.toLocaleString("default", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
  });
};

export const toAPIDate = (stringDate?: any) => {
  const date = stringDate ? new Date(stringDate) : new Date();
  return date.toLocaleDateString("fr-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
};

export const getPriceIva = (prezzo: number, qty: number, iva: number) => {
  return prezzo * qty + (prezzo * qty * iva) / 100;
};

export const fileExtension = (name: string) => {
  return name.substring(name.lastIndexOf(".") + 1);
};

export const checkFileExtensionAccepted = (name: string) => {
  const type = fileExtension(name);

  switch (type) {
    case "xls":
    case "xlsx":
      return true;
    default:
      return false;
  }
};

export const FindTitleRoute = () => {
  const pathname = usePathname();
  const params = useParams();

  let title = NAV_LIST_ARRAY.find((item) => item.href === pathname)?.label;

  if (!title) {
    if (pathname?.includes("master-data") && pathname?.includes("edit")) {
      title =
        params?.type === "1"
          ? LABELS.update_impresa
          : params?.type === "2"
          ? LABELS.update_consulente
          : params?.type === "3"
          ? LABELS.update_persona
          : undefined;
    } else if (pathname?.includes("master-data") && pathname?.includes("new")) {
      title =
        params?.type === "1"
          ? LABELS.new_impresa
          : params?.type === "2"
          ? LABELS.new_consulente
          : params?.type === "3"
          ? LABELS.new_persona
          : undefined;
    } else if (pathname?.includes("services") && pathname?.includes("edit")) {
      title = LABELS.SERVICES.update_service;
    } else if (pathname?.includes("services") && pathname?.includes("new")) {
      title = LABELS.SERVICES.new_service;
    } else if (pathname?.includes("invoices") && pathname?.includes("/edit") && !pathname?.includes("credit-note")) {
      title = LABELS.modifica_fattura;
    } else if (pathname?.includes("invoices") && pathname?.includes("new")) {
      title = LABELS.nuova_fattura;
    } else if (pathname?.includes("invoices") && pathname?.includes("viewer")) {
      title = LABELS.fattura;
    } else if (pathname?.includes("invoices") && pathname?.includes("credit-note") && !pathname?.includes("/edit")) {
      title = LABELS.nota_di_credito;
    } else if (pathname?.includes("invoices") && pathname?.includes("credit-note") && pathname?.includes("/edit")) {
      title = LABELS.modifica_nota_di_credito;
    } else if (pathname?.includes("management-control")) {
      title = LABELS.controllo_gestione;
    }
  }
  return title;
};
