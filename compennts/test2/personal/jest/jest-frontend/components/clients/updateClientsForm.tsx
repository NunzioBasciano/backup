import {
  Button,
  Checkbox,
  ErrorAlert,
  FormField,
  FormSectionTitle,
  Input,
  InputSearchAutocomplete,
  Select,
  SuccessAlert,
  TextArea,
} from "@/components";
import { LABELS, VALIDATE_EMAIL } from "@/constants";
import { findDomains } from "@/helpers";
import {
  UseFetchClientCities,
  UseFetchClients,
  UseFetchDomains,
  UsePostClients,
  UseUpdateClients,
  UseUpdateClientsProps,
} from "@/hooks";
import { ClientProps, TailwindProps } from "@/types";
import * as Form from "@radix-ui/react-form";
import { Session } from "next-auth";
import { useState } from "react";
import { useUpdateEffect } from "usehooks-ts";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export interface UpdateClientsFormProps extends TailwindProps {
  session?: Session;
  client?: ClientProps;
  type: number;
}

export const UpdateClientsForm = ({
  className,
  client,
  session,
  type,
}: UpdateClientsFormProps) => {
  const router = useRouter();

  const {
    updateClients,
    isSuccess: updateSucces,
    isError: updateError,
  } = UseUpdateClients(client?.id);
  const {
    postClients,
    isSuccess: postSucces,
    isError: postError,
  } = UsePostClients();

  const [isLoading, setIsLoading] = useState(false);
  const [check_legale_operativa, set_check_legale_operativa] = useState(true);
  const [id_azienda_associata, set_id_azienda_associata] = useState<number>();

  const { data: dom_micro_job_array } = UseFetchDomains("micro_job");
  const { data: dom_natura_giuridica_array } =
    UseFetchDomains("natura_giuridica");

  const [formState, setFormState] = useState<UseUpdateClientsProps>({
    ragione_sociale: client?.ragione_sociale,
    descrizione_attivita: client?.descrizione_attivita,
    codice_fiscale: client?.codice_fiscale,
    partita_iva: client?.partita_iva,
    comune_legale: client?.comune_legale,
    provincia_legale: client?.provincia_legale ?? "CT",
    cap_legale: client?.cap_legale,
    indirizzo_legale: client?.indirizzo_legale,
    comune_operativa: client?.comune_operativa,
    provincia_operativa: client?.provincia_operativa,
    cap_operativa: client?.cap_operativa,
    indirizzo_operativa: client?.indirizzo_operativa,
    natura_giuridica: client?.natura_giuridica?.id,
    telefono: client?.telefono,
    mobile: client?.mobile,
    codice_ateco: client?.codice_ateco,
    job_id: client?.job_id,
    email: client?.email,
    sito_web: client?.sito_web,
    pec: client?.pec,
    collaboratore: client?.labels?.collaboratore,
    socio_cna: client?.labels?.socio_cna,
    type_client: type,
    erogatore: client?.labels?.erogatore,
    procacciatore: client?.labels?.procacciatore,
    company_vat: client?.company_vat, //company associata
    company_rag_soc: client?.company_rag_soc, //company associata
    artigiano: client?.labels?.artigiano,
    id_paese: "IT",
    codice_destinatario: client?.codice_destinatario,
    contatto_iniziale: client?.contatto_iniziale,
    dimesso: client?.dimesso,
    diretto: client?.diretto,
  });

  const { data: companies, isFetching: companiesFetching } = UseFetchClients({
    page: 1,
    type: 1,
    search: formState.company_rag_soc ?? "",
  });

  const [formSubmit, setFormSubmit] = useState(false);
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<UseUpdateClientsProps>({
    mode: "onBlur",
    defaultValues: formState,
  });

  const { data: cities_legale } = UseFetchClientCities(formState.comune_legale);
  const [id_comune_legale, set_id_comune_legale] = useState<number>();

  const { data: cities_operativa } = UseFetchClientCities(
    formState.comune_operativa
  );
  const [id_comune_operativa, set_id_comune_operativa] = useState<number>();

  const onSubmit = (values: any, e: any) => {
    e.preventDefault();
    client ? updateClients(formState) : postClients(formState);
    setIsLoading(true);
  };

  useUpdateEffect(() => {
    if (updateSucces || postSucces) {
      // refetchCompanies()
      setIsLoading(false);
      toast.success(<SuccessAlert />);
      router.push("/master-data");
    }
  }, [updateSucces, postSucces]);

  useUpdateEffect(() => {
    if (updateError || postError) {
      setIsLoading(false);
      toast.error(<ErrorAlert />);
    }
  }, [updateError, postError]);

  const checkLegaleOperativa = (value: boolean) => {
    set_check_legale_operativa(value);
    if (value) {
      setFormState({
        ...formState,
        indirizzo_operativa: formState.indirizzo_legale,
        provincia_operativa: formState.provincia_legale,
        comune_operativa: formState.comune_legale,
        cap_operativa: formState.cap_legale,
      });
    } else {
      setFormState({
        ...formState,
        indirizzo_operativa: undefined,
        provincia_operativa: undefined,
        comune_operativa: undefined,
        cap_operativa: undefined,
      });
    }
  };

  return (
    <Form.Root className="FormRoot" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex justify-between items-start">
        <div className="p-7 bg-white rounded border-[1px] border-grey-blue w-2/3">
          <div className="w-full">
            <div className="flex items-center space-x-6 mb-4">
              <Checkbox
                id={`tag-artigiano`}
                label={LABELS.artigiano}
                checked={formState.artigiano === 1 ? true : false}
                onCheckedChange={(value) =>
                  setFormState({
                    ...formState,
                    artigiano: value ? 1 : undefined,
                  })
                }
              />
              <Checkbox
                id={`tag-collaboratore`}
                label={LABELS.collaboratore}
                checked={formState.collaboratore === 1 ? true : false}
                onCheckedChange={(value) =>
                  setFormState({
                    ...formState,
                    collaboratore: value ? 1 : undefined,
                  })
                }
              />
              <Checkbox
                id={`tag-erogatore`}
                label={LABELS.SERVICES.erogatore}
                checked={formState.erogatore === 1 ? true : false}
                onCheckedChange={(value) =>
                  setFormState({
                    ...formState,
                    erogatore: value ? 1 : undefined,
                  })
                }
              />
              <Checkbox
                id={`tag-procacciatore`}
                label={LABELS.SERVICES.procacciatore}
                checked={formState.procacciatore === 1 ? true : false}
                onCheckedChange={(value) =>
                  setFormState({
                    ...formState,
                    procacciatore: value ? 1 : undefined,
                  })
                }
              />
              <Checkbox
                id={`tag-socio-cna`}
                label={LABELS.socio_cna}
                checked={formState.socio_cna === 1 ? true : false}
                onCheckedChange={(value) =>
                  setFormState({
                    ...formState,
                    socio_cna: value ? 1 : undefined,
                  })
                }
              />
              <Checkbox
                id={`tag-diretto`}
                label={LABELS.diretto}
                checked={formState.diretto === 1 ? true : false}
                onCheckedChange={(value) =>
                  setFormState({
                    ...formState,
                    diretto: value ? 1 : undefined,
                  })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-x-4 mb-3">
              <FormField
                className={`mb-3 ${type !== 3 ? "col-span-2" : ""}`}
                label={
                  type === 1
                    ? LABELS.INPUTS.ragione_sociale
                    : LABELS.INPUTS.nome_cognome
                }
              >
                <Input
                  className={`w-full font-xs`}
                  formSubmit={formSubmit}
                  control={control}
                  rules={{ required: true }}
                  name="ragione_sociale"
                  type="text"
                  value={formState.ragione_sociale}
                  onChangeValue={(value) =>
                    setFormState({ ...formState, ragione_sociale: value })
                  }
                  required
                />
              </FormField>
              {type !== 3 ? (
                <FormField label={LABELS.INPUTS.partita_iva}>
                  <Input
                    className={`w-full font-xs`}
                    formSubmit={formSubmit}
                    control={control}
                    rules={{ required: true }}
                    name="partita_iva"
                    type="text"
                    value={formState.partita_iva}
                    onChangeValue={(value) =>
                      setFormState({ ...formState, partita_iva: value })
                    }
                    required
                  />
                </FormField>
              ) : null}
              <FormField label={LABELS.INPUTS.codice_fiscale}>
                <Input
                  className={`w-full font-xs`}
                  formSubmit={formSubmit}
                  control={control}
                  rules={{
                    required: true,
                  }}
                  name="codice_fiscale"
                  type="text"
                  value={formState.codice_fiscale}
                  onChangeValue={(value) =>
                    setFormState({ ...formState, codice_fiscale: value })
                  }
                  required
                />
              </FormField>
            </div>

            {type !== 3 ? (
              <>
                <FormField
                  className="mb-3"
                  label={LABELS.INPUTS.descrizione_attivita}
                >
                  <TextArea
                    formSubmit={formSubmit}
                    control={control}
                    rules={{ required: true }}
                    name="descrizione_attivita"
                    className="w-full font-xs"
                    value={formState.descrizione_attivita}
                    onChangeValue={(value) =>
                      setFormState({
                        ...formState,
                        descrizione_attivita: value,
                      })
                    }
                    required
                  />
                </FormField>

                <div className="grid grid-cols-2 gap-x-4">
                  {type === 1 ? (
                    <FormField label={LABELS.INPUTS.codice_ateco}>
                      <Input
                        className={`w-full font-xs`}
                        formSubmit={formSubmit}
                        control={control}
                        rules={{
                          valueAsNumber: true,
                          maxLength: 6,
                        }}
                        name="codice_ateco"
                        type="number"
                        maxLength={6}
                        value={formState.codice_ateco}
                        onChangeValue={(value) =>
                          setFormState({ ...formState, codice_ateco: value })
                        }
                      />
                    </FormField>
                  ) : null}
                  {type === 2 ? (
                    <FormField label={LABELS.INPUTS.natura_giuridica}>
                      <Select
                        control={control}
                        rules={{ required: true }}
                        formSubmit={formSubmit}
                        name="natura_giuridica"
                        className="w-full font-xs"
                        options={dom_natura_giuridica_array
                          ?.filter((item) => item.is_active > 0)
                          .map((item) => {
                            return {
                              id: item.id,
                              value: item.description,
                            };
                          })}
                        currentValue={findDomains(
                          formState.natura_giuridica,
                          dom_natura_giuridica_array
                        )}
                        onValueChange={(value) => {
                          setFormState({
                            ...formState,
                            natura_giuridica: parseInt(value),
                          });
                          {
                            setValue("natura_giuridica", parseInt(value));
                          }
                        }}
                        placeholder={LABELS.INPUTS.select_value}
                        byId
                        currentId={formState.natura_giuridica}
                      />
                    </FormField>
                  ) : null}
                  <FormField label={LABELS.INPUTS.mestiere}>
                    <Select
                      control={control}
                      rules={{ required: true }}
                      formSubmit={formSubmit}
                      name="job_id"
                      className="w-full font-xs"
                      options={dom_micro_job_array
                        ?.sort((a, b) =>
                          a.description.localeCompare(b.description)
                        )
                        ?.filter((item) => item.is_active > 0)
                        .map((item) => {
                          return {
                            id: item.id,
                            value: item.description,
                          };
                        })}
                      currentValue={findDomains(
                        formState.job_id,
                        dom_micro_job_array
                      )}
                      onValueChange={(value) => {
                        setFormState({ ...formState, job_id: parseInt(value) });
                        {
                          setValue("job_id", parseInt(value));
                        }
                      }}
                      placeholder={LABELS.INPUTS.select_value}
                      byId
                      currentId={formState.job_id}
                    />
                  </FormField>
                </div>
              </>
            ) : null}

            <FormSectionTitle
              label={
                type !== 3 ? LABELS.INPUTS.sede_legale : LABELS.INPUTS.residenza
              }
            />

            <div className="grid grid-cols-2 gap-x-4">
              <FormField className="mb-3" label={LABELS.INPUTS.indirizzo}>
                <Input
                  className="w-full "
                  formSubmit={formSubmit}
                  control={control}
                  rules={{ required: true }}
                  name="indirizzo_legale"
                  type="text"
                  value={formState.indirizzo_legale}
                  onChangeValue={(value) =>
                    setFormState({
                      ...formState,
                      indirizzo_legale: value,
                      indirizzo_operativa: check_legale_operativa
                        ? value
                        : formState.indirizzo_operativa,
                    })
                  }
                  placeholder={LABELS.INPUTS.indirizzo_placeholder}
                  required
                />
              </FormField>
              <FormField className="mb-3" label={LABELS.INPUTS.provincia}>
                <Input
                  className="w-full "
                  formSubmit={formSubmit}
                  control={control}
                  name="provincia_legale"
                  type="text"
                  value={formState.provincia_legale}
                  onChangeValue={(value) =>
                    setFormState({
                      ...formState,
                      provincia_legale: value,
                      provincia_operativa: check_legale_operativa
                        ? value
                        : formState.provincia_operativa,
                    })
                  }
                  placeholder={LABELS.INPUTS.provincia_placeholder}
                  disabled
                />
              </FormField>
              <FormField className="mb-3" label={LABELS.INPUTS.comune}>
                <InputSearchAutocomplete
                  control={control}
                  formSubmit={formSubmit}
                  name="comune_legale"
                  index="comune_legale"
                  items={cities_legale?.map((item) => {
                    return {
                      id: item.id,
                      value: item.city,
                      label: item.city + ", " + item.zip,
                    };
                  })}
                  update_items={(value) =>
                    setFormState({
                      ...formState,
                      comune_legale:
                        value && value?.length > 0 ? value : undefined,
                      provincia_legale:
                        cities_legale?.find(
                          (city) => city.id === id_comune_legale
                        )?.province ?? formState.provincia_legale,
                      cap_legale:
                        cities_legale?.find(
                          (city) => city.id === id_comune_legale
                        )?.zip ?? formState.cap_legale,
                      comune_operativa: check_legale_operativa
                        ? value && value?.length > 0
                          ? value
                          : undefined
                        : formState.comune_operativa,
                      provincia_operativa: check_legale_operativa
                        ? cities_legale?.find(
                            (city) => city.id === id_comune_legale
                          )?.province ?? formState.provincia_legale
                        : formState.provincia_operativa,
                      cap_operativa: check_legale_operativa
                        ? cities_legale?.find(
                            (city) => city.id === id_comune_legale
                          )?.zip ?? formState.cap_legale
                        : formState.cap_operativa,
                    })
                  }
                  current_value={formState.comune_legale ?? ""}
                  id={id_comune_legale}
                  set_id={set_id_comune_legale}
                  required
                />
              </FormField>
              <FormField className="mb-3" label={LABELS.INPUTS.cap}>
                <Input
                  className="w-full "
                  formSubmit={formSubmit}
                  control={control}
                  rules={{
                    valueAsNumber: true,
                  }}
                  name="cap_legale"
                  type="number"
                  value={formState.cap_legale}
                  onChangeValue={(value) =>
                    setFormState({
                      ...formState,
                      cap_legale: value ?? undefined,
                      cap_operativa: check_legale_operativa
                        ? value ?? undefined
                        : formState.cap_operativa,
                    })
                  }
                  placeholder={LABELS.INPUTS.cap_placeholder}
                  disabled
                />
              </FormField>
            </div>
            {type !== 3 ? (
              <>
                <Checkbox
                  id="check_legate_operativa"
                  label={LABELS.INPUTS.check_legale_operativa}
                  checked={check_legale_operativa}
                  onCheckedChange={(value) => checkLegaleOperativa(value)}
                />
                {!check_legale_operativa ? (
                  <>
                    <FormSectionTitle label={LABELS.INPUTS.sede_operativa} />

                    <div className="grid grid-cols-2 gap-x-4">
                      <FormField
                        className="mb-3"
                        label={LABELS.INPUTS.indirizzo}
                      >
                        <Input
                          className="w-full "
                          formSubmit={formSubmit}
                          control={control}
                          rules={{ required: true }}
                          name="indirizzo_operativa"
                          type="text"
                          value={formState.indirizzo_operativa}
                          onChangeValue={(value) =>
                            setFormState({
                              ...formState,
                              indirizzo_operativa: value,
                            })
                          }
                          placeholder={LABELS.INPUTS.indirizzo_placeholder}
                          required
                        />
                      </FormField>
                      <FormField
                        className="mb-3"
                        label={LABELS.INPUTS.provincia}
                      >
                        <Input
                          className="w-full "
                          formSubmit={formSubmit}
                          control={control}
                          name="provincia_operativa"
                          type="text"
                          value={formState.provincia_operativa}
                          onChangeValue={(value) =>
                            setFormState({
                              ...formState,
                              provincia_operativa: value,
                            })
                          }
                          placeholder={LABELS.INPUTS.provincia_placeholder}
                          disabled
                        />
                      </FormField>
                      <FormField className="mb-3" label={LABELS.INPUTS.comune}>
                        <InputSearchAutocomplete
                          control={control}
                          formSubmit={formSubmit}
                          name="comune_operativa"
                          index="comune_operativa"
                          items={cities_operativa?.map((item) => {
                            return {
                              id: item.id,
                              value: item.city,
                              label: item.city + ", " + item.zip,
                            };
                          })}
                          update_items={(value) =>
                            setFormState({
                              ...formState,
                              comune_operativa:
                                value && value?.length > 0 ? value : undefined,
                              provincia_operativa:
                                cities_operativa?.find(
                                  (city) => city.id === id_comune_operativa
                                )?.province ?? formState.provincia_operativa,
                              cap_operativa:
                                cities_legale?.find(
                                  (city) => city.id === id_comune_operativa
                                )?.zip ?? formState.cap_operativa,
                            })
                          }
                          current_value={formState.comune_operativa ?? ""}
                          id={id_comune_operativa}
                          set_id={set_id_comune_operativa}
                          required
                        />
                      </FormField>
                      <FormField className="mb-3" label={LABELS.INPUTS.cap}>
                        <Input
                          className="w-full "
                          formSubmit={formSubmit}
                          control={control}
                          rules={{
                            valueAsNumber: true,
                          }}
                          name="cap_operativa"
                          type="number"
                          value={formState.cap_operativa}
                          onChangeValue={(value) =>
                            setFormState({
                              ...formState,
                              cap_operativa: value ?? undefined,
                            })
                          }
                          placeholder={LABELS.INPUTS.cap_placeholder}
                          disabled
                        />
                      </FormField>
                    </div>
                  </>
                ) : null}
              </>
            ) : (
              <div className="grid grid-cols-2 gap-x-4">
                <FormField label={LABELS.INPUTS.azienda_associata}>
                  <InputSearchAutocomplete
                    control={control}
                    formSubmit={formSubmit}
                    name="azienda_associata"
                    index="azienda_associata"
                    items={companies?.data.map((item) => {
                      return {
                        id: item.id,
                        value: item.ragione_sociale,
                      };
                    })}
                    update_items={(value) =>
                      setFormState({
                        ...formState,
                        company_rag_soc:
                          value && value?.length > 0 ? value : undefined,
                        company_vat: companies?.data.find(
                          (company) => company.id === id_azienda_associata
                        )?.partita_iva,
                      })
                    }
                    current_value={formState.company_rag_soc ?? ""}
                    id={id_azienda_associata}
                    set_id={set_id_azienda_associata}
                  />
                </FormField>
              </div>
            )}

            {type !== 3 ? (
              <>
                <FormSectionTitle
                  label={LABELS.INPUTS.fatturazione_elettronica}
                />

                <div className="grid grid-cols-2 gap-x-4">
                  <FormField label={LABELS.INPUTS.codice_destinatario}>
                    <Input
                      className="w-full "
                      formSubmit={formSubmit}
                      control={control}
                      rules={{ required: formState.pec ? false : true }}
                      name="codice_destinatario"
                      type="text"
                      value={formState.codice_destinatario}
                      onChangeValue={(value) =>
                        setFormState({
                          ...formState,
                          codice_destinatario: value,
                        })
                      }
                      required={formState.pec ? false : true}
                    />
                  </FormField>
                  <FormField label={LABELS.INPUTS.pec}>
                    <Input
                      className="w-full "
                      formSubmit={formSubmit}
                      control={control}
                      rules={{
                        required:
                          formState.codice_destinatario &&
                          formState.codice_destinatario !== "0000000"
                            ? false
                            : true,
                        pattern: VALIDATE_EMAIL,
                      }}
                      onBlur={() => {
                        if (!formState.codice_destinatario) {
                          setFormState({
                            ...formState,
                            codice_destinatario: "0000000",
                          });
                        }
                      }}
                      name="pec"
                      type="email"
                      value={formState.pec}
                      onChangeValue={(value) =>
                        setFormState({ ...formState, pec: value })
                      }
                      required={
                        formState.codice_destinatario &&
                        formState.codice_destinatario !== "0000000"
                          ? false
                          : true
                      }
                    />
                  </FormField>
                </div>
              </>
            ) : null}
            <FormSectionTitle label={LABELS.INPUTS.contatti} />

            <div className="grid grid-cols-2 gap-x-4 mb-3">
              <FormField label={LABELS.INPUTS.telefono}>
                <Input
                  className="w-full  mb-3"
                  formSubmit={formSubmit}
                  control={control}
                  rules={{
                    valueAsNumber: true,
                  }}
                  name="telefono"
                  type="string"
                  value={formState.telefono}
                  onChangeValue={(value) =>
                    setFormState({ ...formState, telefono: value })
                  }
                  placeholder={LABELS.INPUTS.telefono_placeholder}
                />
              </FormField>
              <FormField label={LABELS.INPUTS.mobile}>
                <Input
                  className="w-full  mb-3"
                  formSubmit={formSubmit}
                  control={control}
                  rules={{
                    valueAsNumber: true,
                    required: true,
                  }}
                  name="mobile"
                  type="string"
                  value={formState.mobile}
                  onChangeValue={(value) =>
                    setFormState({ ...formState, mobile: value })
                  }
                  placeholder={LABELS.INPUTS.mobile_placeholder}
                  required
                />
              </FormField>
              <FormField label={LABELS.INPUTS.email}>
                <Input
                  className="w-full"
                  formSubmit={formSubmit}
                  control={control}
                  rules={{
                    pattern: VALIDATE_EMAIL,
                    required: true,
                  }}
                  name="email"
                  type="email"
                  value={formState.email}
                  onChangeValue={(value) =>
                    setFormState({ ...formState, email: value })
                  }
                  placeholder={LABELS.INPUTS.email_placeholder}
                  required
                />
              </FormField>
              <FormField label={LABELS.INPUTS.sito_web}>
                <Input
                  className="w-full"
                  formSubmit={formSubmit}
                  control={control}
                  name="sito_web"
                  type="text"
                  value={formState.sito_web}
                  onChangeValue={(value) =>
                    setFormState({ ...formState, sito_web: value })
                  }
                  placeholder={LABELS.INPUTS.sito_web_placeholder}
                />
              </FormField>
              {type === 3 ? (
                <FormField label={LABELS.INPUTS.pec} className="mt-3">
                  <Input
                    className="w-full"
                    control={control}
                    rules={{
                      pattern: VALIDATE_EMAIL,
                    }}
                    name="pec"
                    type="email"
                    value={formState.pec}
                    onChangeValue={(value) =>
                      setFormState({ ...formState, pec: value })
                    }
                  />
                </FormField>
              ) : null}
            </div>
            <div className="grid grid-cols-2 gap-x-4">
              <FormField label={LABELS.contatto_iniziale}>
                <Input
                  className="w-full"
                  formSubmit={formSubmit}
                  control={control}
                  name="contatto_iniziale"
                  type="text"
                  value={formState.contatto_iniziale}
                  onChangeValue={(value) =>
                    setFormState({ ...formState, contatto_iniziale: value })
                  }
                />
              </FormField>
              <div className="flex justify-end">
                <Form.Submit asChild>
                  <Button
                    type="submit"
                    isLoading={isLoading}
                    disabled={isLoading}
                    className="w-fit h-fit mt-6"
                    onClick={() => setFormSubmit(formSubmit ? false : true)}
                  >
                    <span>
                      {type === 1
                        ? client
                          ? LABELS.update_impresa
                          : LABELS.create_impresa
                        : type === 2
                        ? client
                          ? LABELS.update_consulente
                          : LABELS.create_consulente
                        : type === 3
                        ? client
                          ? LABELS.update_persona
                          : LABELS.create_persona
                        : ""}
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
