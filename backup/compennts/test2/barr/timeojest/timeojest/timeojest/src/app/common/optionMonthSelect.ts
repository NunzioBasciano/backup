import { getCurrentYear } from "@/function/getCurrentYear";

const currentYear = getCurrentYear();
export const optionMonthSelect = [
  {
    value: `01/01/${currentYear}-01/31/${currentYear}`,
    label: "Gennaio",
  },
  {
    value: `02/01/${currentYear}-02/28/${currentYear}`,
    label: "Febbraio",
  },
  {
    value: `03/01/${currentYear}-03/31/${currentYear}`,
    label: "marzo",
  },
  {
    value: `04/01/${currentYear}-04/30/${currentYear}`,
    label: "Aprile",
  },
  {
    value: `05/01/${currentYear}-05/31/${currentYear}`,
    label: "Maggio",
  },
  {
    value: `06/01/${currentYear}-06/30/${currentYear}`,
    label: "Giugno",
  },
  {
    value: `07/01/${currentYear}-07/31/${currentYear}`,
    label: "Luglio",
  },
  {
    value: `08/01/${currentYear}-08/31/${currentYear}`,
    label: "Agosto",
  },
  {
    value: `09/01/${currentYear}-09/30/${currentYear}`,
    label: "Settembre",
  },
  {
    value: `10/01/${currentYear}-10/31/${currentYear}`,
    label: "Ottobre",
  },
  {
    value: `11/01/${currentYear}-11/30/${currentYear}`,
    label: "Novembre",
  },
  {
    value: `12/01/${currentYear}-12/31/${currentYear}`,
    label: "Dicembre",
  },
];
