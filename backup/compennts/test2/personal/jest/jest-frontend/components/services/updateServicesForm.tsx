import {
  Button,
  Checkbox,
  ClientsSelect,
  ErrorAlert,
  FormField,
  Input,
  InputDate,
  Select,
  SuccessAlert,
  TextArea,
} from "@/components";
import { LABELS } from "@/constants";
import { getUserCompanyMeta, toAPIDate } from "@/helpers";
import {
  UseFetchServicesType,
  UsePostServices,
  UseUpdateServices,
  UseUpdateServicesProps,
} from "@/hooks";
import { ServiceProps, TailwindProps } from "@/types";
import * as Form from "@radix-ui/react-form";
import { Session } from "next-auth";
import { useEffect, useState } from "react";
import { useUpdateEffect } from "usehooks-ts";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export interface UpdateServicesFormProps extends TailwindProps {
  session?: Session;
  service?: ServiceProps;
}

export const UpdateServicesForm = ({
  className,
  service,
  session,
}: UpdateServicesFormProps) => {
  const router = useRouter();

  const {
    updateServices,
    isSuccess: updateSucces,
    isError: updateError,
  } = UseUpdateServices(service?.id);
  const {
    postServices,
    isSuccess: postSucces,
    isError: postError,
  } = UsePostServices();

  const [isLoading, setIsLoading] = useState(false);

  const [tabValue, setTabValue] = useState<string>("companies");
  const [tabEroValue, setTabEroValue] = useState<string>("companies");
  const [tabProValue, setTabProValue] = useState<string>("companies");

  const company = getUserCompanyMeta(
    session?.user.user_data.user_companies,
    session?.user.user_data.user_meta
  )

  useUpdateEffect(() => {
    router.push("/services");
  }, [company])
  
  const {
    data: servicesType,
    isFetching,
    refetch,
  } = UseFetchServicesType(session);
  const today = toAPIDate(new Date());

  const [formState, setFormState] = useState<UseUpdateServicesProps>({
    id_client: service?.client.id,
    rag_soc_client: service?.client.name,
    type_service: service?.type_service.id,
    date: service?.date ?? today,
    exp_date:
      service && !isNaN(new Date(service.exp_date).getDay())
        ? service?.exp_date
        : today,
    importo: service?.importo ?? 0,
    note: service?.note,
    residuo: service?.residuo,
    fatturato: service?.fatturato,
    isPrcErg: false,
    ero_pro: [
      {
        id: service?.erogatore.id,
        name: service?.erogatore.name,
        ruolo: "erogatore",
        costo: service?.erogatore.costo ?? 0,
        quota: service?.erogatore.quota ?? 0,
        percentuale: service?.erogatore.percentuale ?? 0,
        pagato: service?.erogatore.pagato,
      },
      {
        id: service?.procacciatore.id,
        name: service?.procacciatore.name,
        ruolo: "procacciatore",
        costo: service?.procacciatore.costo ?? 0,
        quota: service?.procacciatore.quota ?? 0,
        percentuale: service?.procacciatore.percentuale ?? 0,
        pagato: service?.procacciatore.pagato,
      },
    ],
  });

  const [formSubmit, setFormSubmit] = useState(false);
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<UseUpdateServicesProps>({
    mode: "onBlur",
    defaultValues: formState,
  });

  const onSubmit = (values: any, e: any) => {
    e.preventDefault();
    service ? updateServices(formState) : postServices(formState);
    setIsLoading(true);
  };

  useUpdateEffect(() => {
    if (updateSucces || postSucces) {
      // refetchCompanies()
      setIsLoading(false);
      toast.success(<SuccessAlert />);
      router.push("/services?tab=uninvoiced");
    }
  }, [updateSucces, postSucces]);

  useUpdateEffect(() => {
    if (updateError || postError) {
      setIsLoading(false);
      toast.error(<ErrorAlert />);
    }
  }, [updateError, postError]);

  useEffect(() => {
    const quote = formState.ero_pro?.map((item) => {
      return item.quota;
    });
    let tot_quote = 0;
    quote?.map((q) => (tot_quote += q));
    setFormState({
      ...formState,
      residuo: formState.importo - tot_quote,
    });
  }, [formState.ero_pro, formState.importo]);

  useEffect(() => {
    setFormState({
      ...formState,
      ero_pro: formState.ero_pro?.map((item) => {
        return {
          ...item,
          quota:
            item.costo > 0
              ? item.costo
              : formState.importo && item.percentuale > 0
              ? (formState.importo / 100) * item.percentuale
              : 0,
        };
      }),
    });
  }, [formState.importo]);

  useUpdateEffect(() => {
    if (formState.type_service) {
      const note = servicesType?.find(
        (service) => service.id === formState.type_service
      )?.note;
      setFormState({
        ...formState,
        note: note,
      });
      setValue("note", note);
    }
  }, [formState.type_service]);

  return (
    <Form.Root className="FormRoot" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex justify-between items-start">
        <div className="w-[35%] sticky top-header-whit-top-padding bg-white rounded border-[1px] border-grey-blue p-5">
          <ClientsSelect
            control={control}
            formSubmit={formSubmit}
            disabled={service ? true : false}
            tabValue={tabValue}
            setTabValue={setTabValue}
            rag_soc={formState?.rag_soc_client}
            id_client={formState.id_client}
            set_id_client={(value) =>
              setFormState({ ...formState, id_client: value })
            }
          />
        </div>
        <div
          className="ml-4 p-7 bg-white rounded border-[1px] border-grey-blue"
          style={{ width: "calc(65% - 16px" }}
        >
          <div className="w-full">
            <div className="grid grid-cols-4 gap-x-4 mb-3">
              <FormField
                label={LABELS.SERVICES.servizio}
                className="col-span-3"
              >
                <Select
                  control={control}
                  rules={{ required: true }}
                  formSubmit={formSubmit}
                  name="type_service"
                  className="w-full font-xs"
                  options={servicesType
                    ?.filter((item) => item.is_active > 0)
                    .map((item) => {
                      return {
                        id: item.id,
                        value: item.description,
                      };
                    })}
                  currentValue={
                    servicesType?.find(
                      (item) => item.id === formState.type_service
                    )?.description
                  }
                  onValueChange={(value) => {
                    setFormState({
                      ...formState,
                      type_service: parseInt(value),
                    });
                    {
                      setValue("type_service", parseInt(value));
                    }
                  }}
                  placeholder={LABELS.INPUTS.select_value}
                  byId
                  currentId={formState.type_service}
                />
              </FormField>
              <div className="flex flex-col justify-end">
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
                  required={true}
                />
              </div>
            </div>

            <FormField className="mb-3" label={LABELS.SERVICES.note}>
              <TextArea
                formSubmit={formSubmit}
                control={control}
                rules={{ required: true }}
                name="note"
                className="w-full font-xs"
                value={formState.note}
                onChangeValue={(value) =>
                  setFormState({ ...formState, note: value })
                }
                required
              />
            </FormField>

            <FormField label={LABELS.SERVICES.imponibile} className="mb-3">
              <Input
                className="w-full font-xs text-right"
                control={control}
                rules={{ min: 1 }}
                name="importo"
                type="number"
                value={formState.importo}
                onChangeValue={(value) =>
                  setFormState({
                    ...formState,
                    importo: value ? parseFloat(value) : 0,
                  })
                }
              />
            </FormField>

            {/* <Checkbox
                className="mb-3"
                id='PrcErg'
                label={LABELS.INPUTS.is_prc_erg}
                checked={formState.isPrcErg ? true : false}
                onCheckedChange={(value) => {
                  setFormState({...formState, isPrcErg: value})
                }}
              /> */}

            <div className="p-2.5 pt-5 border-[1px] border-grey-blue rounded mb-3">
              <div className="grid grid-cols-2 gap-x-4">
                {formState.ero_pro?.map((item, key) => (
                  <div key={key} className="col-span-1">
                    <ClientsSelect
                      className="mb-3"
                      id={key}
                      control={control}
                      formSubmit={formSubmit}
                      tabValue={key > 0 ? tabProValue : tabEroValue}
                      setTabValue={key > 0 ? setTabProValue : setTabEroValue}
                      rag_soc={item.name}
                      id_client={item.id}
                      set_id_client={(value) =>
                        setFormState({
                          ...formState,
                          ero_pro: formState.ero_pro?.map((item, index) => {
                            if (index === key) {
                              return { ...item, id: value };
                            } else {
                              return item;
                            }
                          }),
                        })
                      }
                      prc_erg
                    />

                    <div className="grid grid-cols-3 gap-x-4">
                      <FormField label={LABELS.INPUTS.costo} className="mb-3">
                        <Input
                          className="w-full font-xs text-right"
                          control={control}
                          name={"costo" + key}
                          type="number"
                          value={item.costo}
                          onChangeValue={(value) =>
                            setFormState({
                              ...formState,
                              ero_pro: formState.ero_pro?.map((item, index) => {
                                if (index === key) {
                                  return {
                                    ...item,
                                    costo: value ? parseFloat(value) : 0,
                                    percentuale: 0,
                                    quota: value ? parseFloat(value) : 0,
                                  };
                                } else {
                                  return item;
                                }
                              }),
                            })
                          }
                        />
                      </FormField>
                      <FormField label="%" className="mb-3">
                        <Input
                          className="w-full font-xs text-right"
                          control={control}
                          name={"percet" + key}
                          type="number"
                          value={item.percentuale}
                          onChangeValue={(value) =>
                            setFormState({
                              ...formState,
                              ero_pro: formState.ero_pro?.map((item, index) => {
                                if (index === key) {
                                  return {
                                    ...item,
                                    percentuale: value ? parseFloat(value) : 0,
                                    costo: 0,
                                    quota:
                                      (formState.importo / 100) *
                                      (value ? parseFloat(value) : 0),
                                  };
                                } else {
                                  return item;
                                }
                              }),
                            })
                          }
                        />
                      </FormField>
                      <FormField label={LABELS.INPUTS.quota} className="mb-3">
                        <Input
                          className="w-full font-xs text-right"
                          control={control}
                          name={"quota" + key}
                          type="number"
                          value={item.quota}
                          onChangeValue={(value) =>
                            setFormState({
                              ...formState,
                              ero_pro: formState.ero_pro?.map((item, index) => {
                                if (index === key) {
                                  return {
                                    ...item,
                                    quota: value ? parseFloat(value) : 0,
                                  };
                                } else {
                                  return item;
                                }
                              }),
                            })
                          }
                          disabled
                        />
                      </FormField>
                    </div>
                    <Checkbox
                      className="uppercase"
                      id={"pagato" + key}
                      label={LABELS.SERVICES.pagato}
                      checked={item.pagato && item.pagato > 0 ? true : false}
                      onCheckedChange={(value) => {
                        setFormState({
                          ...formState,
                          ero_pro: formState.ero_pro?.map((item, index) => {
                            if (index === key) {
                              return { ...item, pagato: value ? 1 : 0 };
                            } else {
                              return item;
                            }
                          }),
                        });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <FormField label={LABELS.SERVICES.residuo} className="mb-3">
              <Input
                className="w-full font-xs text-right"
                control={control}
                name="acconto"
                type="number"
                value={formState.residuo}
                onChangeValue={(value) =>
                  setFormState({
                    ...formState,
                    residuo: value ? parseFloat(value) : 0,
                  })
                }
                disabled
              />
            </FormField>
            <div className="grid grid-cols-4 gap-x-4">
              <FormField
                label={LABELS.SERVICES.scadenza_servizio}
                className="col-span-1"
              >
                <InputDate
                  formSubmit={formSubmit}
                  control={control}
                  rules={{ required: true }}
                  name="exp_date"
                  setCurrentDate={(value) => {
                    setFormState({ ...formState, exp_date: value });
                    setValue("exp_date", value ?? "");
                  }}
                  currentDate={formState.exp_date}
                  required={true}
                />
              </FormField>
              <div className="col-span-2" />
              <div className="col-span-1 flex justify-end items-end">
                <Form.Submit asChild>
                  <Button
                    type="submit"
                    isLoading={isLoading}
                    disabled={isLoading}
                    className="w-fit h-fit"
                    onClick={() => setFormSubmit(formSubmit ? false : true)}
                  >
                    <span>
                      {service
                        ? LABELS.SERVICES.update_service
                        : LABELS.SERVICES.create_service}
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
