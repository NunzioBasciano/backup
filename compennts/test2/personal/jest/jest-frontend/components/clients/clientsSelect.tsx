import { FormField, Input, InputSearchAutocomplete } from "@/components";
import { CLIENTS_TABS, LABELS } from "@/constants";
import { UseFetchClients } from "@/hooks/useClients";
import Apartment from "@/public/svg/apartment.svg";
import Group from "@/public/svg/group.svg";
import Person from "@/public/svg/person.svg";
import { ClientsListProps, TailwindProps, WithChildren } from "@/types";
import * as Tabs from "@radix-ui/react-tabs";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Control } from "react-hook-form";

export interface ClientsSelectProps extends TailwindProps {
  id?: number;
  formSubmit?: boolean;
  control: Control<any>;
  disabled?: boolean;
  tabValue: string;
  setTabValue: Dispatch<SetStateAction<string>>;
  rag_soc?: string;
  id_client?: number;
  set_id_client: (value?: number) => void;
  prc_erg?: boolean;
}

export const ClientsSelect = ({
  className,
  id,
  control,
  formSubmit,
  disabled,
  tabValue,
  setTabValue,
  rag_soc,
  id_client,
  set_id_client,
  prc_erg,
}: ClientsSelectProps) => {
  const [searchText, setSearchText] = useState<string>(rag_soc ?? "");

  const { data: companies, isFetching: companiesFetching } = UseFetchClients({
    page: 1,
    type: 1,
    search: searchText,
  });
  const { data: consultants, isFetching: consultantsFetching } =
    UseFetchClients({
      page: 1,
      type: 2,
      search: searchText,
    });
  const { data: persons, isFetching: personsFetching } = UseFetchClients({
    page: 1,
    type: 3,
    search: searchText,
  });

  // const [value, setValue] = useState<string>("companies");
  // const [currValue, setCurrValue] = useState<string>("companies");
  // const isFirst = useIsFirstRender();

  // useEffect(() => {
  //   setValue(
  //     companies?.data.find((item) => item.id === id_client)
  //       ? CLIENTS_TABS.COMPANIES.value
  //       : consultants?.data.find((item) => item.id === id_client)
  //       ? CLIENTS_TABS.CONSULTANTS.value
  //       : persons?.data.find((item) => item.id === id_client)
  //       ? CLIENTS_TABS.PERSONS.value
  //       : id_client
  //       ? undefined
  //       : currValue
  //   );
  // }, [companies?.data, consultants?.data, persons?.data]);

  // useUpdateEffect(() => {
  //   setCurrValue(value ?? "");
  // }, [value]);

  // useUpdateEffect(() => {
  //   setTabValue(value);
  // }, [value]);

  useEffect(() => {
    rag_soc ? setSearchText(rag_soc) : null;
  }, [rag_soc]);

  return (
    <Tabs.Root
      onValueChange={(value) => {
        setSearchText("");
        set_id_client(undefined);
        setTabValue(value);
      }}
      value={tabValue}
      className={"text-xs " + className}
    >
      {!prc_erg ? (
        <div className={`flex items-center justify-between mb-2`}>
          <span className="text-xs text-grey-dark uppercase font-medium truncate">
            {LABELS.INPUTS.tipologia_cliente}
          </span>
        </div>
      ) : null}
      <Tabs.List className="flex items-center justify-between mb-2.5 border-[1px] border-grey-blue rounded overflow-hidden">
        <ClientsSelectTrigger
          disabled={disabled}
          value={CLIENTS_TABS.COMPANIES.value}
          label={CLIENTS_TABS.COMPANIES.label}
        >
          <Apartment className="fill-grey-dark mr-1 w-4 h-4 min-w-[16px] min-h-[16px] group-data-[state=active]:fill-black" />
        </ClientsSelectTrigger>
        <ClientsSelectTrigger
          disabled={disabled}
          value={CLIENTS_TABS.CONSULTANTS.value}
          label={CLIENTS_TABS.CONSULTANTS.label}
        >
          <Group className="fill-grey-dark mr-1 w-4 h-4 min-w-[16px] min-h-[16px] group-data-[state=active]:fill-black" />
        </ClientsSelectTrigger>
        <ClientsSelectTrigger
          disabled={disabled}
          value={CLIENTS_TABS.PERSONS.value}
          label={CLIENTS_TABS.PERSONS.label}
        >
          <Person className="fill-grey-dark mr-1 w-4 h-4 min-w-[16px] min-h-[16px] group-data-[state=active]:fill-black" />
        </ClientsSelectTrigger>
      </Tabs.List>
      <ClientsSelectContent
        id={id}
        control={control}
        formSubmit={formSubmit}
        tabValue={CLIENTS_TABS.COMPANIES.value}
        items={companies}
        id_client={id_client}
        set_id_client={set_id_client}
        searchText={searchText}
        setSearchText={setSearchText}
        prc_erg={prc_erg}
        disabled={disabled}
      />
      <ClientsSelectContent
        id={id}
        control={control}
        formSubmit={formSubmit}
        tabValue={CLIENTS_TABS.CONSULTANTS.value}
        items={consultants}
        id_client={id_client}
        set_id_client={set_id_client}
        searchText={searchText}
        setSearchText={setSearchText}
        prc_erg={prc_erg}
        disabled={disabled}
      />
      <ClientsSelectContent
        id={id}
        control={control}
        formSubmit={formSubmit}
        tabValue={CLIENTS_TABS.PERSONS.value}
        items={persons}
        id_client={id_client}
        set_id_client={set_id_client}
        searchText={searchText}
        setSearchText={setSearchText}
        prc_erg={prc_erg}
        noAdditional
        disabled={disabled}
      />
    </Tabs.Root>
  );
};

export interface ClientsSelectTriggerProps extends TailwindProps, WithChildren {
  value: string;
  label: string;
  disabled?: boolean;
}

export const ClientsSelectTrigger = ({
  className,
  children,
  value,
  label,
  disabled,
}: ClientsSelectTriggerProps) => {
  return (
    <Tabs.Trigger
      disabled={disabled}
      value={value}
      className={`group flex items-center justify-center truncate w-1/3 py-2.5 px-5 bg-white border-r-[1px] last:border-r-0 border-grey-blue ${
        disabled ? "" : "hover:bg-grey-blue"
      } data-[disabled]:opacity-50 data-[state=active]:bg-grey-blue data-[state=inactive]:text-grey-dark`}
    >
      {children}
      <div className="flex items-center truncate">
        <span className=" first-letter:uppercase font-medium truncate">
          {label}
        </span>
      </div>
    </Tabs.Trigger>
  );
};

export interface ClientsSelectContentProps extends TailwindProps {
  id?: number;
  tabValue: string;
  control: Control<any>;
  formSubmit?: boolean;
  items?: ClientsListProps;
  id_client?: number;
  set_id_client: (value?: number) => void;
  searchText?: string;
  setSearchText: (value: string) => void;
  noAdditional?: boolean;
  prc_erg?: boolean;
  disabled?: boolean;
}

export const ClientsSelectContent = ({
  className,
  id,
  tabValue,
  control,
  formSubmit,
  items,
  id_client,
  set_id_client,
  searchText,
  setSearchText,
  noAdditional,
  prc_erg,
  disabled,
}: ClientsSelectContentProps) => {
  const [codice_destinatario, set_codice_destinatario] = useState<
    string | undefined
  >(undefined);
  const [cpec, set_pec] = useState<string | undefined>(undefined);

  useEffect(() => {
    set_codice_destinatario(
      items?.data.find((item) => item.id === id_client)?.codice_destinatario ??
        ""
    );
    set_pec(items?.data.find((item) => item.id === id_client)?.pec ?? "");
  }, [id_client]);

  return (
    <Tabs.Content value={tabValue}>
      <div className="FormRoot w-full">
        <FormField
          className={`${noAdditional ? "" : "mb-3"}`}
          label={
            prc_erg
              ? id && id > 0
                ? LABELS.SERVICES.procacciatore
                : LABELS.SERVICES.erogatore
              : LABELS.INPUTS.ragione_sociale
          }
        >
          <InputSearchAutocomplete
            control={control}
            formSubmit={formSubmit}
            name={`rag_soc_client` + (id ?? "")}
            index={
              prc_erg
                ? id && id > 0
                  ? LABELS.SERVICES.procacciatore
                  : LABELS.SERVICES.erogatore
                : LABELS.INPUTS.ragione_sociale
            }
            items={items?.data.map((item) => {
              return {
                id: item.id,
                value: item.ragione_sociale,
              };
            })}
            update_items={(value) => setSearchText(value ?? "")}
            current_value={searchText}
            id={id_client}
            set_id={set_id_client}
            disabled={disabled}
            required
          />
        </FormField>
        {noAdditional || prc_erg ? null : (
          <div className={`grid grid-cols-2 gap-x-4`}>
            <FormField label={LABELS.INPUTS.codice_destinatario}>
              <Input
                control={control}
                onChangeValue={() => {}}
                className="w-full font-xs"
                name={`codice_destinatario` + (id ?? "")}
                type="text"
                value={codice_destinatario}
                disabled
              />
            </FormField>
            <FormField label={LABELS.INPUTS.pec}>
              <Input
                control={control}
                onChangeValue={() => {}}
                className="w-full font-xs"
                name={`pec` + id}
                type="text"
                value={cpec}
                disabled
              />
            </FormField>
          </div>
        )}
      </div>
    </Tabs.Content>
  );
};
