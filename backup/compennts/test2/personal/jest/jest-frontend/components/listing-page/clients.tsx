import {
  Checkbox,
  ContentListing,
  DialogClientDetails,
  EditDropdown,
  ErrorAlert,
  ItemListing,
  RowListing,
  SuccessAlert,
  TabListing,
  TabsProps,
  TagLabel,
} from "@/components";
import {
  CLIENTS_TABS,
  CLIENTS_TABS_ARRAY,
  COMPANIES_ORDERS,
  COMPANIES_ORDERSBY_ARRAY,
  CONSULTANTS_ORDERS,
  CONSULTANTS_ORDERSBY_ARRAY,
  LABELS,
  PERSONS_ORDERS,
  PERSONS_ORDERSBY_ARRAY,
} from "@/constants";
import { getUserCompanyMeta } from "@/helpers";
import {
  UseDeleteClient,
  UseExportAllClients,
  UseExportClients,
  UseFetchClients,
} from "@/hooks/useClients";
import Apartament from "@/public/svg/apartment.svg";
import { TailwindProps, UserMetaProps, UsersProps } from "@/types";
import { Session } from "next-auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useUpdateEffect } from "usehooks-ts";
import { EditButton } from "../atoms/editButton";

export interface ListClientsProps extends TailwindProps {
  session?: Session;
  userData?: UsersProps;
  userMeta: UserMetaProps[];
  isLoading?: boolean;
}

export const ClientsListing = ({
  className,
  session,
  userData,
  userMeta,
  isLoading,
}: ListClientsProps) => {
  const loop = [...Array(2)];

  const userCompany = getUserCompanyMeta(userData?.companies, userMeta);

  const [currentTab, setCurrentTab] = useState(CLIENTS_TABS.COMPANIES.value);

  const router = useRouter();

  useEffect(() => {
    const type =
      currentTab === CLIENTS_TABS.COMPANIES.value
        ? CLIENTS_TABS.COMPANIES.id
        : currentTab === CLIENTS_TABS.CONSULTANTS.value
        ? CLIENTS_TABS.CONSULTANTS.id
        : currentTab === CLIENTS_TABS.PERSONS.value
        ? CLIENTS_TABS.PERSONS.id
        : undefined;

    const handleEvent = () => {
      router.push(`/master-data/${type}/new`);
    };

    window.addEventListener("item:add", handleEvent);

    return () => {
      window.removeEventListener("item:add", handleEvent);
    };
  }, [currentTab]);

  const [searchText, setSearchText] = useState("");

  const [csv, setCsv] = useState(false);
  const [xls, setXls] = useState(false);
  const [handleExp, setHandleExp] = useState(false);

  const [selectedClients, setSelectedClients] = useState<number[]>([]);

  useEffect(() => {
    window.addEventListener("search:change", (e: any) => {
      setSearchText(e.detail);
    });
    window.addEventListener("exp:doc", (e: any) => {
      expDoc(e.detail.csv, e.detail.xls);
    });

    return () => {
      window.removeEventListener("search:change", (e: any) => {
        setSearchText(e.detail);
      });
      window.removeEventListener("exp:doc", (e: any) => {
        expDoc(e.detail.csv, e.detail.xls);
      });
    };
  });

  const expDoc = (csv: boolean, xls: boolean) => {
    setCsv(csv);
    setXls(xls);
    setHandleExp(!handleExp);
  };

  const handleCheck = (id: number, checked: boolean) => {
    var updatedList = [...selectedClients];
    if (checked) {
      updatedList = [...selectedClients, id];
    } else {
      updatedList.splice(selectedClients.indexOf(id), 1);
    }
    setSelectedClients(updatedList);
  };

  const [mestiere, set_mestiere] = useState<string>(); // TEMPORERY
  const [macro_job, set_macro_job] = useState<number>();
  const [micro_job, set_micro_job] = useState<number>();
  const [city, set_city] = useState<string | undefined>("");
  const [labels, set_labels] = useState<(string | undefined)[]>();
  const [tags, set_tags] = useState<(number | undefined)[]>();

  const [companiesPage, setCompaniesPage] = useState(1);
  const [consultantsPage, setConsultantsPage] = useState(1);
  const [personsPage, setPersonsPage] = useState(1);

  const [companiesOrderBy, setCompaniesOrderBy] = useState(
    COMPANIES_ORDERS.CLIENT.orderby
  );
  const [consultantsOrderBy, setConsultantsOrderBy] = useState(
    CONSULTANTS_ORDERS.CLIENT.orderby
  );
  const [personsOrderBy, setPersonsOrderBy] = useState(
    PERSONS_ORDERS.CLIENT.orderby
  );

  const [companiesOrder, setCompaniesOrder] = useState(
    COMPANIES_ORDERS.CLIENT.defaultOrder
  );
  const [consultantsOrder, setConsultantsOrder] = useState(
    CONSULTANTS_ORDERS.CLIENT.defaultOrder
  );
  const [personsOrder, setPersonsOrder] = useState(
    PERSONS_ORDERS.CLIENT.defaultOrder
  );

  const {
    data: companies,
    isFetching: companiesFetching,
    refetch: refetchCompany,
  } = UseFetchClients({
    page: companiesPage,
    orderby: companiesOrderBy,
    order: companiesOrder,
    type: 1,
    session: session,
    search: searchText,
    mestiere: mestiere,
    macro_job: macro_job,
    micro_job: micro_job,
    city: city,
    labels: labels,
  });
  const {
    data: consultants,
    isFetching: consultantsFetching,
    refetch: refetchConsultants,
  } = UseFetchClients({
    page: consultantsPage,
    orderby: consultantsOrderBy,
    order: consultantsOrder,
    type: 2,
    session: session,
    search: searchText,
    mestiere: mestiere,
    macro_job: macro_job,
    micro_job: micro_job,
    city: city,
    labels: labels,
  });
  const {
    data: persons,
    isFetching: personsFetching,
    refetch: refetchPersons,
  } = UseFetchClients({
    page: personsPage,
    orderby: personsOrderBy,
    order: personsOrder,
    type: 3,
    session: session,
    search: searchText,
    mestiere: mestiere,
    macro_job: macro_job,
    micro_job: micro_job,
    city: city,
    labels: labels,
  });

  const [tabs, setTabs] = useState<TabsProps[]>();

  useEffect(() => {
    setCompaniesPage(1);
    setConsultantsPage(1);
    setPersonsPage(1);
    setCurrentTab(CLIENTS_TABS.COMPANIES.value);
    setCompaniesOrderBy(COMPANIES_ORDERS.CLIENT.orderby);
    setConsultantsOrderBy(CONSULTANTS_ORDERS.CLIENT.orderby);
    setPersonsOrderBy(PERSONS_ORDERS.CLIENT.orderby);
    setCompaniesOrder(COMPANIES_ORDERS.CLIENT.defaultOrder);
    setConsultantsOrder(CONSULTANTS_ORDERS.CLIENT.defaultOrder);
    setPersonsOrder(PERSONS_ORDERS.CLIENT.defaultOrder);
  }, [session]);

  useEffect(() => {
    setTabs([
      {
        ...CLIENTS_TABS.COMPANIES,
        total: companies ? companies?.total ?? 0 : undefined,
        ordersBy: COMPANIES_ORDERSBY_ARRAY,
        currentOrderBy: companiesOrderBy,
        setCurrentOrder: (value: string, order: string) => {
          setCompaniesOrderBy(value);
          setCompaniesOrder(order);
          setCompaniesPage(1);
        },
      },
      {
        ...CLIENTS_TABS.CONSULTANTS,
        total: consultants ? consultants?.total ?? 0 : undefined,
        ordersBy: CONSULTANTS_ORDERSBY_ARRAY,
        currentOrderBy: consultantsOrderBy,
        setCurrentOrder: (value: string, order: string) => {
          setConsultantsOrderBy(value);
          setConsultantsOrder(order);
          setConsultantsPage(1);
        },
      },

      {
        ...CLIENTS_TABS.PERSONS,
        total: persons ? persons?.total ?? 0 : undefined,
        ordersBy: PERSONS_ORDERSBY_ARRAY,
        currentOrderBy: personsOrderBy,
        setCurrentOrder: (value: string, order: string) => {
          setPersonsOrderBy(value);
          setPersonsOrder(order);
          setPersonsPage(1);
        },
      },
    ]);
  }, [
    companiesOrderBy,
    companiesOrder,
    companies,
    consultantsOrderBy,
    consultantsOrder,
    consultants,
    personsOrderBy,
    personsOrder,
    persons,
  ]);

  useUpdateEffect(() => {
    if (selectedClients.length > 0) {
      csv
        ? UseExportClients(
            {
              page: consultantsPage,
              orderby: consultantsOrderBy,
              order: consultantsOrder,
              type: CLIENTS_TABS_ARRAY.find((tab) => tab.value === currentTab)
                ?.id,
              session: session,
              search: searchText,
              mestiere: mestiere,
              macro_job: macro_job,
              micro_job: micro_job,
              city: city,
              labels: labels,
              exp: "csv",
              ids: selectedClients,
            },
            selectedClients.length
          )
        : null;
      xls
        ? UseExportClients(
            {
              page: consultantsPage,
              orderby: consultantsOrderBy,
              order: consultantsOrder,
              type: CLIENTS_TABS_ARRAY.find((tab) => tab.value === currentTab)
                ?.id,
              session: session,
              search: searchText,
              mestiere: mestiere,
              macro_job: macro_job,
              micro_job: micro_job,
              city: city,
              labels: labels,
              exp: "xls",
              ids: selectedClients,
            },
            selectedClients.length
          )
        : null;
    } else {
      csv
        ? UseExportAllClients(
            {
              page: consultantsPage,
              orderby: consultantsOrderBy,
              order: consultantsOrder,
              type: CLIENTS_TABS_ARRAY.find((tab) => tab.value === currentTab)
                ?.id,
              session: session,
              search: searchText,
              mestiere: mestiere,
              macro_job: macro_job,
              micro_job: micro_job,
              city: city,
              labels: labels,
              exp: "csv",
            },
            (CLIENTS_TABS_ARRAY.find((tab) => tab.value === currentTab)?.id ===
            1
              ? companies?.total
              : CLIENTS_TABS_ARRAY.find((tab) => tab.value === currentTab)
                  ?.id === 2
              ? consultants?.total
              : persons?.total) ?? 0
          )
        : null;
      xls
        ? UseExportAllClients(
            {
              page: consultantsPage,
              orderby: consultantsOrderBy,
              order: consultantsOrder,
              type: CLIENTS_TABS_ARRAY.find((tab) => tab.value === currentTab)
                ?.id,
              session: session,
              search: searchText,
              mestiere: mestiere,
              macro_job: macro_job,
              micro_job: micro_job,
              city: city,
              labels: labels,
              exp: "xls",
            },
            (CLIENTS_TABS_ARRAY.find((tab) => tab.value === currentTab)?.id ===
            1
              ? companies?.total
              : CLIENTS_TABS_ARRAY.find((tab) => tab.value === currentTab)
                  ?.id === 2
              ? consultants?.total
              : persons?.total) ?? 0
          )
        : null;
    }
  }, [handleExp]);

  const {
    deleteClient,
    isSuccess: deleteSuccess,
    isError: deleteError,
  } = UseDeleteClient();

  useUpdateEffect(() => {
    if (deleteSuccess) {
      refetchCompany();
      refetchConsultants();
      refetchPersons();

      toast.success(<SuccessAlert />);
    }
  }, [deleteSuccess]);

  useUpdateEffect(() => {
    if (deleteError) {
      toast.error(<ErrorAlert />);
    }
  }, [deleteError]);

  return tabs ? (
    <>
      <TabListing
        tabs={tabs}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        session={session}
        className={className}
        sticky
        enabledFilter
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
        count={
          currentTab === CLIENTS_TABS.COMPANIES.value
            ? companies?.total
            : currentTab === CLIENTS_TABS.CONSULTANTS.value
            ? consultants?.total
            : persons?.total
        }
        setChecked={(value: boolean) => {
          currentTab === CLIENTS_TABS.COMPANIES.value
            ? setSelectedClients(
                value
                  ? companies?.data.map((item) => {
                      return item.id;
                    }) ?? []
                  : []
              )
            : currentTab === CLIENTS_TABS.CONSULTANTS.value
            ? setSelectedClients(
                value
                  ? consultants?.data.map((item) => {
                      return item.id;
                    }) ?? []
                  : []
              )
            : setSelectedClients(
                value
                  ? persons?.data.map((item) => {
                      return item.id;
                    }) ?? []
                  : []
              );
        }}
      >
        <ContentListing
          value={CLIENTS_TABS.COMPANIES.value}
          totalPage={companies?.last_page}
          currentPage={companiesPage}
          setCurrentPage={setCompaniesPage}
          isFetching={!companies || companiesFetching}
        >
          {companies && companies.data && !companiesFetching ? (
            companies.data.map((client, key) => (
              <DialogClientDetails key={key} client={client}>
                <RowListing isChecking itemsStart isLink>
                  <Checkbox
                    id={"check" + client.id}
                    className="absolute left-2 top-4.5"
                    checked={
                      selectedClients.find((item) => item === client.id)
                        ? true
                        : false
                    }
                    onCheckedChange={(value) => handleCheck(client.id, value)}
                  />
                  <ItemListing
                    columnValue={COMPANIES_ORDERS.CLIENT.column_value}
                    truncate
                  >
                    <div className="flex items-center mb-1">
                      <span className="font-semibold block truncate">
                        {client.ragione_sociale ? client.ragione_sociale : "-"}
                      </span>
                      {client.labels.socio_cna ? (
                        <TagLabel
                          border
                          className="bg-white uppercase ml-2"
                          tag="bg-yellow"
                          noTruncate
                          inline_table
                        >
                          {LABELS.socio_cna}
                        </TagLabel>
                      ) : null}
                    </div>
                    <div className="flex items-center">
                      <Apartament className="fill-grey-dark min-w-[16px] min-h-[16px] w-[16px] h-[16px] mr-2" />
                      <span className="text-grey-dark truncate">
                        {client.partita_iva
                          ? client.id_paese + client.partita_iva
                          : "-"}
                      </span>
                    </div>
                  </ItemListing>
                  <ItemListing
                    columnValue={COMPANIES_ORDERS.SEDE_LEGALE.column_value}
                    truncate
                  >
                    {client.indirizzo_legale} <br />
                    {client.comune_legale} {client.provincia_legale}{" "}
                    {client.cap_legale}
                  </ItemListing>
                  <ItemListing
                    columnValue={
                      COMPANIES_ORDERS.DESCRIZIONE_ATTIVITA.column_value
                    }
                    truncate
                  >
                    {client.descrizione_attivita
                      ? client.descrizione_attivita
                      : ""}
                  </ItemListing>
                  <ItemListing
                    columnValue={COMPANIES_ORDERS.MESTIERE.column_value}
                    truncate
                  >
                    {client.job_id ? client.job_info.micro.descr : "-"}
                  </ItemListing>
                  <ItemListing
                    columnValue={COMPANIES_ORDERS.CODICE_ATECO.column_value}
                    truncate
                  >
                    {client.codice_ateco ? client.codice_ateco : "-"}
                  </ItemListing>

                  {userData?.user_type === 1 || userCompany?.level === 1 ? (
                    <EditDropdown
                      className="absolute right-2 top-4.5"
                      text={
                        <>
                          {LABELS.delete_impresa}{" "}
                          <span className="font-medium">
                            {client.ragione_sociale}
                          </span>
                          ?
                        </>
                      }
                      updateUrl={`/master-data/1/${client.id}/edit`}
                      deleteItem={() => deleteClient(client.id)}
                    />
                  ) : (
                    <EditButton
                      className="top-4.5"
                      href={`/master-data/1/${client.id}/edit`}
                    />
                  )}
                </RowListing>
              </DialogClientDetails>
            ))
          ) : (
            <div className="w-full animate-pulse">
              {loop.map((value, key) => (
                <div
                  key={key}
                  className="my-3 h-[41px] w-full bg-grey-blue rounded"
                ></div>
              ))}
            </div>
          )}
        </ContentListing>

        <ContentListing
          value={CLIENTS_TABS.CONSULTANTS.value}
          totalPage={consultants?.last_page}
          currentPage={consultantsPage}
          setCurrentPage={setConsultantsPage}
          isFetching={!consultants || consultantsFetching}
        >
          {consultants && consultants.data && !consultantsFetching ? (
            consultants.data.map((client, key) => (
              <DialogClientDetails key={key} client={client}>
                <RowListing isChecking itemsStart isLink>
                  <Checkbox
                    id={"check" + client.id}
                    className="absolute left-2 top-4.5"
                    checked={
                      selectedClients.find((item) => item === client.id)
                        ? true
                        : false
                    }
                    onCheckedChange={(value) => handleCheck(client.id, value)}
                  />
                  <ItemListing
                    columnValue={COMPANIES_ORDERS.CLIENT.column_value}
                    truncate
                  >
                    <div className="flex items-center mb-1">
                      <span className="font-semibold block truncate">
                        {client.ragione_sociale ? client.ragione_sociale : "-"}
                      </span>
                      {client.labels.socio_cna ? (
                        <TagLabel
                          border
                          className="bg-white uppercase ml-2"
                          tag="bg-yellow"
                          noTruncate
                          inline_table
                        >
                          {LABELS.socio_cna}
                        </TagLabel>
                      ) : null}
                    </div>
                    <div className="flex items-center">
                      <Apartament className="fill-grey-dark min-w-[16px] min-h-[16px] w-[16px] h-[16px] mr-2" />
                      <span className="text-grey-dark">
                        {client.partita_iva
                          ? client.id_paese + client.partita_iva
                          : "-"}
                      </span>
                    </div>
                  </ItemListing>
                  <ItemListing
                    columnValue={CONSULTANTS_ORDERS.CODICE_FISCALE.column_value}
                    truncate
                    className="uppercase"
                  >
                    {client.codice_fiscale ? client.codice_fiscale : "-"}
                  </ItemListing>
                  <ItemListing
                    columnValue={CONSULTANTS_ORDERS.SEDE_LEGALE.column_value}
                    truncate
                  >
                    {client.indirizzo_legale} <br />
                    {client.comune_legale} {client.provincia_legale}{" "}
                    {client.cap_legale}
                  </ItemListing>
                  <ItemListing
                    columnValue={
                      CONSULTANTS_ORDERS.DESCRIZIONE_ATTIVITA.column_value
                    }
                    truncate
                  >
                    {client.descrizione_attivita
                      ? client.descrizione_attivita
                      : "-"}
                  </ItemListing>
                  <ItemListing
                    columnValue={CONSULTANTS_ORDERS.CODICE_ATECO.column_value}
                    truncate
                  >
                    {client.codice_ateco ? client.codice_ateco : "-"}
                  </ItemListing>
                  {userData?.user_type === 1 || userCompany?.level === 1 ? (
                    <EditDropdown
                      className="absolute right-2 top-4.5"
                      text={
                        <>
                          {LABELS.delete_consulente}{" "}
                          <span className="font-medium">
                            {client.ragione_sociale}
                          </span>
                          ?
                        </>
                      }
                      updateUrl={`/master-data/2/${client.id}/edit`}
                      deleteItem={() => deleteClient(client.id)}
                    />
                  ) : (
                    <EditButton
                      className="top-4.5"
                      href={`/master-data/2/${client.id}/edit`}
                    />
                  )}
                </RowListing>
              </DialogClientDetails>
            ))
          ) : (
            <div className="w-full animate-pulse">
              {loop.map((value, key) => (
                <div
                  key={key}
                  className="my-3 h-[41px] w-full bg-grey-blue rounded"
                ></div>
              ))}
            </div>
          )}
        </ContentListing>

        <ContentListing
          value={CLIENTS_TABS.PERSONS.value}
          totalPage={persons?.last_page}
          currentPage={personsPage}
          setCurrentPage={setPersonsPage}
          isFetching={!persons || personsFetching}
        >
          {persons && persons.data && !personsFetching ? (
            persons.data.map((client, key) => (
              <DialogClientDetails key={key} client={client}>
                <RowListing isChecking itemsStart isLink>
                  <Checkbox
                    id={"check" + client.id}
                    className="absolute left-2 top-4.5"
                    checked={
                      selectedClients.find((item) => item === client.id)
                        ? true
                        : false
                    }
                    onCheckedChange={(value) => handleCheck(client.id, value)}
                  />
                  <ItemListing
                    columnValue={PERSONS_ORDERS.CLIENT.column_value}
                    truncate
                  >
                    <div className="flex items-center">
                      <span className="font-semibold block truncate">
                        {client.ragione_sociale ? client.ragione_sociale : "-"}
                      </span>
                      {client.labels.socio_cna ? (
                        <TagLabel
                          border
                          className="bg-white uppercase ml-2"
                          tag="bg-yellow"
                          noTruncate
                          inline_table
                        >
                          {LABELS.socio_cna}
                        </TagLabel>
                      ) : null}
                    </div>
                  </ItemListing>
                  <ItemListing
                    columnValue={PERSONS_ORDERS.CODICE_FISCALE.column_value}
                    truncate
                    className="uppercase"
                  >
                    {client.codice_fiscale ? client.codice_fiscale : "-"}
                  </ItemListing>
                  <ItemListing
                    columnValue={PERSONS_ORDERS.AZIENDA_ASSOCIATA.column_value}
                    truncate
                  >
                    {client.company_vat
                      ? client.id_paese + client.company_vat
                      : "-"}
                  </ItemListing>
                  <ItemListing
                    columnValue={PERSONS_ORDERS.INDIRIZZO.column_value}
                    truncate
                  >
                    {client.indirizzo_legale} <br />
                    {client.comune_legale} {client.provincia_legale}{" "}
                    {client.cap_legale}
                  </ItemListing>
                  {userData?.user_type === 1 || userCompany?.level === 1 ? (
                    <EditDropdown
                      className="absolute right-2 top-4.5"
                      text={
                        <>
                          {LABELS.delete_persona}{" "}
                          <span className="font-medium">
                            {client.ragione_sociale}
                          </span>
                          ?
                        </>
                      }
                      updateUrl={`/master-data/3/${client.id}/edit`}
                      deleteItem={() => deleteClient(client.id)}
                    />
                  ) : (
                    <EditButton
                      className="top-4.5"
                      href={`/master-data/3/${client.id}/edit`}
                    />
                  )}
                </RowListing>
              </DialogClientDetails>
            ))
          ) : (
            <div className="w-full animate-pulse">
              {loop.map((value, key) => (
                <div
                  key={key}
                  className="my-3 h-[41px] w-full bg-grey-blue rounded"
                ></div>
              ))}
            </div>
          )}
        </ContentListing>
      </TabListing>
    </>
  ) : null;
};
