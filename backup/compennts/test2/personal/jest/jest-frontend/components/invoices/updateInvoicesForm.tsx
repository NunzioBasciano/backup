import {
  Button,
  Checkbox,
  ClientsSelect,
  DialogListServices,
  ErrorAlert,
  FormField,
  FormSectionTitle,
  Input,
  InputDate,
  Select,
  SuccessAlert,
  UpdateInvoicesFormService,
} from "@/components";
import { CLIENTS_TABS_ARRAY, LABELS, RECEIPT_NOTE_TYPE } from "@/constants";
import { findDomains, getUserCompanyMeta, toAPIDate } from "@/helpers";
import {
  UseFetchDomains,
  UseFetchInvoicesNext,
  UsePostInvoices,
  UseUpdateInvoices,
  UseUpdateInvoicesProps,
} from "@/hooks";
import AddCircle from "@/public/svg/add_circle.svg";
import ContractDelete from "@/public/svg/contract_delete.svg";
import ExportNotes from "@/public/svg/export_notes.svg";
import { InvoiceProps, TailwindProps } from "@/types";
import * as Form from "@radix-ui/react-form";
import { Session } from "next-auth";
import { useEffect, useState } from "react";
import { useUpdateEffect } from "usehooks-ts";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export interface UpdateInvoicesFormProps extends TailwindProps {
  session?: Session;
  invoice?: InvoiceProps;
}

export const UpdateInvoicesForm = ({
  className,
  invoice,
  session,
}: UpdateInvoicesFormProps) => {
  const router = useRouter();

  const {
    updateInvoices,
    isSuccess: updateSucces,
    isError: updateError,
  } = UseUpdateInvoices(invoice?.id);
  const {
    postInvoices,
    isSuccess: postSucces,
    isError: postError,
  } = UsePostInvoices();

  const [isLoading, setIsLoading] = useState(false);
  const [totale, set_totale] = useState(invoice?.totale);
  const [totale_non_ivato, set_totale_non_ivato] = useState(
    invoice?.totale_non_ivato
  );
  
  const company = getUserCompanyMeta(
    session?.user.user_data.user_companies,
    session?.user.user_data.user_meta
  )

  useUpdateEffect(() => {
    router.push("/invoices");
  }, [company])

  const [tabValue, setTabValue] = useState<string>("companies");

  const today = toAPIDate(new Date());

  const [dateNext, setDateNext] = useState(new Date(today).getFullYear());

  const [invoiceType, setInvoiceType] = useState<number>(invoice?.dom_invoice_type_id ? invoice?.dom_invoice_type_id : company?.id === 1 ? RECEIPT_NOTE_TYPE : 1)

  const { data: invoiceNext, refetch: invoiceNextRefetch } =
    UseFetchInvoicesNext(dateNext, invoiceType, session);
  const { data: dom_invoice_type_array } = UseFetchDomains("invoice_type");
  const { data: dom_payment_mode_array } = UseFetchDomains("payment_mode");
  const { data: dom_invoice_status_array } = UseFetchDomains("invoice_status");
  const { data: dom_no_iva_type_array } = UseFetchDomains("no_iva_type");

  const [formState, setFormState] = useState<UseUpdateInvoicesProps>({
    id_client: invoice?.id_client,
    rag_soc_client: invoice?.client_ragione_sociale,
    numero: invoice?.numero ?? invoiceNext?.next_invoice_no,
    numerazione: invoice?.numerazione,
    date: invoice?.date ?? today,
    datepaid: invoice?.datepaid ?? "",
    totale: invoice?.totale,
    totale_non_ivato: invoice?.totale_non_ivato,
    company_importo_iva: invoice?.company_importo_iva ?? 0,
    importo_bollo: invoice?.importo_bollo ?? 0,
    ordine_acquisto_id_documento: invoice?.ordine_acquisto_id_documento,
    dom_invoice_type_id: invoiceType,
    dom_payment_mode_id: invoice?.dom_payment_mode_id,
    dom_invoice_status_id: invoice?.dom_invoice_status_id ?? 1,
    pagato: invoice?.pagato ?? 0,
    acconto: invoice?.deposit,
    services: invoice?.invoice_services ?? [
      {
        service_id: undefined,
        descrizione: "",
        quantita: 1,
        prezzo_unitario: 0,
        percentuale_iva: 0,
        totale_non_ivato: undefined,
        totale: undefined,
        dom_no_iva_type_id: undefined,
        esente_iva: 0,
      },
    ],
  });

  useUpdateEffect(() => {
    setDateNext(new Date(formState.date ?? "").getFullYear());
  }, [formState.date]);

  useUpdateEffect(() => {
    setInvoiceType(formState.dom_invoice_type_id ?? 1);
  }, [formState.dom_invoice_type_id]);

  useUpdateEffect(() => {
    invoiceNextRefetch();
  }, [dateNext, invoiceType]);

  useUpdateEffect(() => {
    if(invoice?.dom_invoice_type_id !== invoiceType || !invoice) {
      setFormState({...formState, numero: invoiceNext?.next_invoice_no})
    } else {
      setFormState({...formState, numero: invoice?.numero})
    }
  }, [invoiceNext])


  const [formSubmit, setFormSubmit] = useState(false);
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<UseUpdateInvoicesProps>({
    mode: "onBlur",
    defaultValues: formState,
  });

  const onSubmit = (values: any, e: any) => {
    e.preventDefault();
    invoice ? updateInvoices(formState) : postInvoices(formState);
    setIsLoading(true);
  };

  useUpdateEffect(() => {
    if (updateSucces || postSucces) {
      // refetchCompanies()
      setIsLoading(false);
      toast.success(<SuccessAlert />);
      router.push("/invoices");
    }
  }, [updateSucces, postSucces]);

  useUpdateEffect(() => {
    if (updateError || postError) {
      setIsLoading(false);
      toast.error(<ErrorAlert />);
    }
  }, [updateError, postError]);

  const checkIsServicesId = () => {
    const value = formState.services?.find((service) => service.service_id);
    return value ? true : false;
  };

  const [isServicesId, setIsServicesId] = useState(checkIsServicesId());

  useEffect(() => {
    setIsServicesId(checkIsServicesId());
  }, [formState.services]);

  useEffect(() => {
    formState.services && formState.services?.length <= 0
      ? addServices()
      : null;
  }, [formState.services]);

  const addServices = (e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.preventDefault();
    setFormState({
      ...formState,
      services: [
        ...(formState.services ?? []),
        {
          service_id: undefined,
          descrizione: "",
          quantita: 1,
          prezzo_unitario: 0,
          percentuale_iva: 0,
          totale_non_ivato: undefined,
          totale: undefined,
          dom_no_iva_type_id: undefined,
          esente_iva: 0,
        },
      ],
    });
  };

  const removeService = (index: number) => {
    const newServices = formState.services?.filter(
      (service, key) => index !== key
    );
    setFormState({ ...formState, services: newServices });
  };

  const resetInvoice = async () => {
    setFormState({
      id_client: invoice ? formState.id_client : undefined,
      numero: invoiceNext?.next_invoice_no,
      numerazione: "",
      date: today,
      datepaid: today,
      totale: 0,
      totale_non_ivato: 0,
      importo_bollo: 0,
      ordine_acquisto_id_documento: "",
      dom_invoice_type_id: undefined,
      dom_payment_mode_id: undefined,
      dom_invoice_status_id: undefined,
      pagato: 0,
      acconto: undefined,
      services: [],
    });
  };

  const resetInvoiceForm = async () => {
    setValue("dom_invoice_type_id", undefined);
    setValue("dom_payment_mode_id", undefined);
    setValue("dom_invoice_status_id", undefined);
    setValue("datepaid", today);
  };

  useEffect(() => {
    let totale = 0;
    formState.services?.map((service) =>
      service.totale ? (totale = totale + service.totale) : 0
    );
    set_totale(totale);
    let totale_no_iva = 0;
    formState.services?.map((service) =>
      service.totale_non_ivato
        ? (totale_no_iva = totale_no_iva + service.totale_non_ivato)
        : 0
    );
    set_totale_non_ivato(totale_no_iva);
  }, [formState.services, formState.importo_bollo]);

  useEffect(() => {
    formState.totale && formState.totale_non_ivato
      ? setFormState({
          ...formState,
          company_importo_iva: formState.totale - formState.totale_non_ivato,
        })
      : null;
  }, [formState.totale, formState.totale_non_ivato]);

  useEffect(() => {
    setFormState({
      ...formState,
      totale: totale,
      totale_non_ivato: totale_non_ivato,
    });
  }, [totale, totale_non_ivato]);

  return (
    <Form.Root className="FormRoot" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex justify-between items-start">
        {!invoice?.id_client ? (
          <div className="w-[35%] sticky top-header-whit-top-padding bg-white rounded border-[1px] border-grey-blue p-5">
            <div className="grid grid-cols-2 gap-x-4">
              <DialogListServices
                session={session}
                id_client={formState.id_client}
                index={formState.services?.length}
                selectedServices={formState.services}
                setFormState={async (
                  id_client,
                  rag_soc_client,
                  type_client,
                  service
                ) => {
                  setTabValue(CLIENTS_TABS_ARRAY[type_client - 1].value);
                  await resetInvoice();
                  service
                    ? setFormState({
                        ...formState,
                        id_client: id_client,
                        rag_soc_client: rag_soc_client,
                        services: [service],
                      })
                    : null;
                  rag_soc_client ? (errors.rag_soc_client = undefined) : null;
                }}
              >
                <Button disabled={isServicesId}>
                  <div className="flex items-center">
                    <ExportNotes className="mr-1 w-4 h-4 min-w-[16px] min-h-[16px] fill-white" />
                    <span className=" first-letter:uppercase truncate">
                      {LABELS.SERVICES.import_service}
                    </span>
                  </div>
                </Button>
              </DialogListServices>
              <Button
                variant="grey"
                onClick={async (e) => {
                  e.preventDefault();
                  await resetInvoice();
                  await resetInvoiceForm();
                }}
              >
                <div className="flex items-center">
                  <ContractDelete className="mr-1 w-4 h-4 min-w-[16px] min-h-[16px] fill-grey-dark" />
                  <span className=" first-letter:uppercase truncate">
                    {LABELS.SERVICES.delete_service}
                  </span>
                </div>
              </Button>
            </div>
            <FormSectionTitle />
            <ClientsSelect
              control={control}
              formSubmit={formSubmit}
              disabled={invoice || isServicesId ? true : false}
              tabValue={tabValue}
              setTabValue={setTabValue}
              rag_soc={formState?.rag_soc_client}
              id_client={formState.id_client}
              set_id_client={(value) =>
                setFormState({ ...formState, id_client: value })
              }
            />
          </div>
        ) : null}
        <div
          className=" p-7 bg-white rounded border-[1px] border-grey-blue"
          style={{ width: "calc(65% - 16px" }}
        >
          {invoice?.id_client ? (
            <div className="flex justify-end">
              <div className="mb-6" style={{ width: "calc(50% - 8px)" }}>
                <FormField label={LABELS.INPUTS.ragione_sociale}>
                  <Input
                    className={`w-full font-xs`}
                    control={control}
                    name="ragione_sociale"
                    type="text"
                    value={invoice.client_ragione_sociale}
                    disabled
                  />
                </FormField>
              </div>
            </div>
          ) : null}
          <div className="w-full">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center">
                <span className="text-sm font-medium first-letter:uppercase mr-2.5">
                  {LABELS.fattura} #
                </span>
                <FormField className="mr-2.5">
                  <Input
                    className={`w-full font-xs text-right`}
                    formSubmit={formSubmit}
                    control={control}
                    rules={{
                      valueAsNumber: true,
                      required: true,
                    }}
                    name="numero"
                    type="number"
                    value={formState.numero}
                    onChangeValue={(value) =>
                      setFormState({
                        ...formState,
                        numero: value ? parseInt(value) : 0,
                      })
                    }
                    required
                  />
                </FormField>
                <FormField>
                  <Input
                    className="w-[30%] font-xs text-right"
                    control={control}
                    name="numerazione"
                    type="text"
                    value={formState.numerazione}
                    onChangeValue={(value) =>
                      setFormState({ ...formState, numerazione: value })
                    }
                  />
                </FormField>
              </div>
              <div className="flex items-center">
                <span className="text-sm font-medium mr-2.5">{LABELS.del}</span>
                <FormField>
                  <InputDate
                    formSubmit={formSubmit}
                    control={control}
                    rules={{ required: true }}
                    name="date"
                    setCurrentDate={(value) => {
                      setFormState({ ...formState, date: value });
                      setValue("date", value ?? "");
                    }}
                    currentDate={formState.date}
                    required
                  />
                </FormField>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-4">
              <FormField className="mb-3" label={LABELS.INPUTS.numero_ordine}>
                <Input
                  control={control}
                  name="ordine_acquisto_id_documento"
                  value={formState.ordine_acquisto_id_documento}
                  onChangeValue={(value) => {
                    setFormState({
                      ...formState,
                      ordine_acquisto_id_documento: value,
                    });
                  }}
                  className={`w-full font-xs ${
                    errors.ordine_acquisto_id_documento ? "border-red" : ""
                  }`}
                  type="text"
                />
              </FormField>
              <FormField label={LABELS.INPUTS.tipo}>
                <Select
                  control={control}
                  rules={{ required: true }}
                  formSubmit={formSubmit}
                  name="dom_invoice_type_id"
                  className="w-full font-xs"
                  options={dom_invoice_type_array
                    ?.filter((item) => item.is_active > 0)
                    .map((item) => {
                      return {
                        id: item.id,
                        value: item.description,
                      };
                    })}
                  currentValue={findDomains(
                    formState.dom_invoice_type_id,
                    dom_invoice_type_array
                  )}
                  onValueChange={(value) => {
                    setFormState({
                      ...formState,
                      dom_invoice_type_id: parseInt(value),
                    });
                    {
                      setValue("dom_invoice_type_id", parseInt(value));
                    }
                  }}
                  placeholder={LABELS.INPUTS.select_value}
                  byId
                  currentId={formState.dom_invoice_type_id}
                />
              </FormField>
              <FormField label={LABELS.INPUTS.metodo_pagamento}>
                <Select
                  control={control}
                  rules={{ required: true }}
                  formSubmit={formSubmit}
                  name="dom_payment_mode_id"
                  className="w-full font-xs"
                  options={dom_payment_mode_array
                    ?.filter((item) => item.is_active > 0)
                    .map((item) => {
                      return {
                        id: item.id,
                        value: item.description,
                      };
                    })}
                  currentValue={findDomains(
                    formState.dom_payment_mode_id,
                    dom_payment_mode_array
                  )}
                  onValueChange={(value) => {
                    setFormState({
                      ...formState,
                      dom_payment_mode_id: parseInt(value),
                    });
                    {
                      setValue("dom_payment_mode_id", parseInt(value));
                    }
                  }}
                  placeholder={LABELS.INPUTS.select_value}
                  byId
                  currentId={formState.dom_payment_mode_id}
                />
              </FormField>
              <FormField label={LABELS.INPUTS.stato}>
                <Select
                  control={control}
                  rules={{ required: true }}
                  formSubmit={formSubmit}
                  name="dom_invoice_status_id"
                  className="w-full font-xs"
                  options={dom_invoice_status_array
                    ?.filter((item) => item.is_active > 0)
                    .map((item) => {
                      return {
                        id: item.id,
                        value: item.description,
                      };
                    })}
                  currentValue={findDomains(
                    formState.dom_invoice_status_id,
                    dom_invoice_status_array
                  )}
                  onValueChange={(value) => {
                    setFormState({
                      ...formState,
                      dom_invoice_status_id: parseInt(value),
                    });
                    {
                      setValue("dom_invoice_status_id", parseInt(value));
                    }
                  }}
                  placeholder={LABELS.INPUTS.select_value}
                  byId
                  currentId={formState.dom_invoice_status_id}
                />
              </FormField>
            </div>

            <FormSectionTitle
              className=" py-8"
              label={LABELS.INPUTS.voci_fattura}
            />

            {formState.services?.map((service, key) => (
              <UpdateInvoicesFormService
                key={key}
                index={key}
                control={control}
                formSubmit={formSubmit}
                setValue={setValue}
                id_client={formState.id_client}
                no_iva_type_array={dom_no_iva_type_array}
                services={formState.services}
                currentService={service}
                removeService={removeService}
                setFormState={(id_client, rag_soc_client) => {
                  setFormState({
                    ...formState,
                    id_client: id_client,
                    rag_soc_client: rag_soc_client,
                  });
                }}
                setCurrentService={(newService) =>
                  setFormState({
                    ...formState,
                    services: formState.services?.map((item, index) => {
                      if (index === newService.index) {
                        return newService;
                      } else {
                        return item;
                      }
                    }),
                  })
                }
              />
            ))}

            <button
              className="flex items-center justify-center bg-grey-light border-[1px] border-grey-blue rounded px-2.5 py-1.5 w-full"
              onClick={(e) => addServices(e)}
            >
              <AddCircle className="w-4 h-4 min-w-[16px] min-h-[16px] fill-grey-dark mr-1" />
              <span className="first-letter:uppercase font-medium text-xs text-grey-dark">
                {LABELS.add_row}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-4 my-8">
              <FormField label={LABELS.INPUTS.importo_bollo}>
                <Input
                  className="w-full font-xs text-right"
                  formSubmit={formSubmit}
                  control={control}
                  rules={{
                    valueAsNumber: true,
                    required: true,
                  }}
                  name="importo_bollo"
                  type="number"
                  value={formState.importo_bollo}
                  onChangeValue={(value) =>
                    setFormState({
                      ...formState,
                      importo_bollo: value ? parseFloat(value) : 0,
                    })
                  }
                  required
                />
              </FormField>
              <FormField label={LABELS.INPUTS.totale_fattura}>
                <Input
                  className="w-full font-xs text-right"
                  formSubmit={formSubmit}
                  control={control}
                  name="totale"
                  type="number"
                  value={formState.totale}
                  onChangeValue={(value) =>
                    setFormState({
                      ...formState,
                      totale: value ? parseFloat(value) : 0,
                    })
                  }
                  required
                  disabled
                />
              </FormField>
              <FormField label={LABELS.INPUTS.acconto}>
                <Input
                  className="w-full font-xs text-right"
                  control={control}
                  name="acconto"
                  type="number"
                  value={formState.acconto}
                  onChangeValue={(value) =>
                    setFormState({
                      ...formState,
                      acconto: value ? parseFloat(value) : 0,
                    })
                  }
                />
              </FormField>
            </div>
            <div className="grid grid-cols-4 gap-x-4 mb-8">
              <div className="flex items-end col-span-2">
                <Checkbox
                  className="uppercase mb-2 mt-[33px]"
                  id="pagato"
                  label={LABELS.INPUTS.fattura_pagata}
                  checked={
                    formState.pagato && formState.pagato > 0 ? true : false
                  }
                  onCheckedChange={(value) => {
                    setFormState({
                      ...formState,
                      pagato: value ? 1 : 0,
                      datepaid: value ? today : "",
                    });
                    setValue("datepaid", value ? today : "");
                  }}
                />
              </div>

              
              {formState.pagato ? (
                <>
                  <div className="flex justify-end col-span-2">
                    <FormField label={LABELS.INPUTS.data_pagamento}>
                      <InputDate
                        formSubmit={formSubmit}
                        control={control}
                        rules={{
                          required:
                            formState.pagato && formState.pagato > 0
                              ? true
                              : false,
                        }}
                        name="datepaid"
                        setCurrentDate={(value) => {
                          setFormState({ ...formState, datepaid: value });
                          setValue("datepaid", value ?? "");
                        }}
                        currentDate={formState.datepaid}
                        required={
                          formState.pagato && formState.pagato > 0
                            ? true
                            : false
                        }
                      />
                    </FormField>
                  </div>
                </>
              ) : null}
            </div>

            <div className="grid grid-cols-2 gap-x-4">
              <Link href="/invoices" className={`px-3 py-1.5 rounded text-sm border-[1px] bg-grey-light text-grey-dark border-grey-light hover:bg-grey-blue first-letter:uppercase w-fit`}>{LABELS.annulla}</Link>
              <div className="flex justify-end">
                <Form.Submit asChild>
                  <Button
                    type="submit"
                    isLoading={isLoading}
                    disabled={isLoading}
                    className="w-fit"
                    onClick={() => setFormSubmit(formSubmit ? false : true)}
                  >
                    <span>
                      {invoice ? LABELS.modifica_fattura : LABELS.crea_fattura}
                    </span>
                  </Button>
                </Form.Submit>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <DevTool control={control} placement="top-left" /> */}
    </Form.Root>
  );
};
