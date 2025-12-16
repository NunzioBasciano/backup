import { NavLinkProps, NavigationProps } from "@/types";
import { ICON, LABELS } from ".";

export const NAV_LIST: NavigationProps[] = [
  {
    title: "principale",
    links: [
      {
        href: "/",
        label: LABELS.dashboard,
        icon: ICON.space_dashboard,
      },
      {
        href: "/master-data",
        label: LABELS.anagrafica,
        icon: ICON.badge,
      },
      {
        href: "/services",
        label: LABELS.servizi,
        icon: ICON.add_notes,
        onlyOperator: true,
      },
      {
        href: "/invoices",
        label: LABELS.fatture,
        icon: ICON.description,
        onlyOperator: true,
      },
    ],
  },
  {
    title: "amministrazione",
    onlyAdmin: true,
    links: [
      {
        href: "/management-control",
        label: LABELS.controllo_gestione,
        icon: ICON.savings,
      },
      {
        href: "/companies",
        label: LABELS.COMPANIES.aziende,
        icon: ICON.apartment,
        onlySuperAdmin: true,
      },
      {
        href: "/users",
        label: LABELS.utenti,
        icon: ICON.face_5,
        onlySuperAdmin: true,
      },
      {
        href: "/type-services",
        label: LABELS.tipo_servizio,
        icon: ICON.add_notes,
      },
      {
        href: "/import-tes",
        label: LABELS.import_tes,
        icon: ICON.backup,
        onlySuperAdmin: true,
      },
    ],
  },
];

export const NAV_LIST_ARRAY: NavLinkProps[] = [
  {
    href: "/",
    label: LABELS.dashboard,
    icon: ICON.space_dashboard,
  },
  {
    href: "/master-data",
    label: LABELS.anagrafica,
    icon: ICON.badge,
  },
  {
    href: "/services",
    label: LABELS.servizi,
    icon: ICON.add_notes,
    onlyOperator: true,
  },
  {
    href: "/invoices",
    label: LABELS.fatture,
    icon: ICON.description,
    onlyOperator: true,
  },
  {
    href: "/management-control",
    label: LABELS.controllo_gestione,
    icon: ICON.savings,
  },
  {
    href: "/companies",
    label: LABELS.COMPANIES.aziende,
    icon: ICON.apartment,
    onlySuperAdmin: true,
  },
  {
    href: "/users",
    label: LABELS.utenti,
    icon: ICON.face_5,
    onlySuperAdmin: true,
  },
  {
    href: "/type-services",
    label: LABELS.tipo_servizio,
    icon: ICON.add_notes,
  },
  {
    href: "/import-tes",
    label: LABELS.import_tes,
    icon: ICON.backup,
  },
  {
    href: "/settings",
    label: LABELS.impostazioni,
  },
];
