import {
  Button,
  Checkbox,
  ErrorAlert,
  FormField,
  FormSectionTitle,
  IconButton,
  Input,
  InputSearchAutocomplete,
  Select,
  SuccessAlert,
} from "@/components";
import {
  COMPANIES_INVOICES_TYPE,
  COMPANIES_USERS_LEVEL,
  LABELS,
  VALIDATE_EMAIL,
} from "@/constants";
import { findDomains } from "@/helpers";
import {
  UseFetchClientCities,
  UsePostCompany,
  UseUpdateCompany,
  UseUpdateCompanyProps,
} from "@/hooks";
import AddCircle from "@/public/svg/add_circle.svg";
import Apartment from "@/public/svg/apartment.svg";
import Cancel from "@/public/svg/cancel.svg";
import { CompanyProps, DomainsProps, TailwindProps, UsersProps } from "@/types";
import * as Form from "@radix-ui/react-form";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useUpdateEffect } from "usehooks-ts";

const findInvoincesType = (id?: number) => {
  const item = COMPANIES_INVOICES_TYPE.find((item) => item.id === id);
  if (item) return item.descr ?? item;
  return undefined;
};

const findUser = (id: number, array?: UsersProps[]) => {
  const item = array?.find((item) => item.id === id);
  return item;
};

export interface UpdateCompaniesFormProps extends TailwindProps {
  company?: CompanyProps;
  all_users?: UsersProps[];
  dom_regime_fiscale_array?: DomainsProps[];
  dom_stato_liquidazione_array?: DomainsProps[];
  refetchCompanies: () => void;
}

export const UpdateCompaniesForm = ({
  className,
  company,
  all_users,
  dom_regime_fiscale_array,
  dom_stato_liquidazione_array,
  refetchCompanies,
}: UpdateCompaniesFormProps) => {
  const {
    updateCompany,
    isSuccess: updateSucces,
    isError: updateError,
  } = UseUpdateCompany(company?.id);
  const {
    postCompany,
    isSuccess: postSucces,
    isError: postError,
  } = UsePostCompany();

  const [users_array, set_users_array] = useState<UsersProps[]>();

  const [check_legale_operativa, set_check_legale_operativa] = useState(true);

  const [formState, setFormState] = useState<UseUpdateCompanyProps>({
    ragione_sociale: company?.ragione_sociale,
    partita_iva: company?.partita_iva,
    codice_fiscale: company?.codice_fiscale,
    tipo_fattura: company?.tipo_fattura.id,
    indirizzo_legale: company?.indirizzo_legale,
    provincia_legale: company?.provincia_legale,
    comune_legale: company?.comune_legale,
    cap_legale: company?.cap_legale,
    indirizzo_operativa: company?.indirizzo_legale,
    provincia_operativa: company?.provincia_legale,
    comune_operativa: company?.comune_legale,
    cap_operativa: company?.cap_legale,
    dom_regime_fiscale_id: company?.dom_regime_fiscale_id.id,
    pec: company?.pec,
    dom_stato_liquidazione_id: company?.dom_stato_liquidazione_id.id,
    iscrizione_rea_ufficio: company?.iscrizione_rea_ufficio,
    iscrizione_rea_numero: company?.iscrizione_rea_numero,
    telefono: company?.telefono,
    mobile: company?.mobile,
    email: company?.email,
    sito_web: company?.sito_web,
    attestato: company?.attestato,
    id_paese: company?.id_paese ?? "IT",
    id_codice: company?.id_codice ?? "07945211006",
    coordinate_bancarie: company?.coordinate_bancarie,
    users:
      !company || company.users.length <= 0
        ? [{ level: COMPANIES_USERS_LEVEL.at(-1)?.id ?? 1 }]
        : company.users,
  });

  const [formSubmit, setFormSubmit] = useState(false);
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<UseUpdateCompanyProps>({
    mode: "onBlur",
    defaultValues: formState,
  });

  const { data: cities_legale } = UseFetchClientCities(formState.comune_legale);
  const [id_comune_legale, set_id_comune_legale] = useState<number>();

  const { data: cities_operativa } = UseFetchClientCities(
    formState.comune_operativa
  );
  const [id_comune_operativa, set_id_comune_operativa] = useState<number>();

  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = (values: any, e: any) => {
    e.preventDefault();
    company ? updateCompany(formState) : postCompany(formState);
    setIsLoading(true);
  };

  useUpdateEffect(() => {
    if (updateSucces || postSucces) {
      refetchCompanies();
      setIsLoading(false);
      toast.success(<SuccessAlert />);
    }
  }, [updateSucces, postSucces]);

  useUpdateEffect(() => {
    if (updateError || postError) {
      setIsLoading(false);
      toast.error(<ErrorAlert />);
    }
  }, [updateError, postError]);

  useEffect(() => {
    set_users_array(all_users?.filter((user) => user.user_type > 1)); // && user.is_active > 0
  }, [all_users]);

  const addUser = () => {
    setFormState({
      ...formState,
      users: [
        ...(formState.users ?? []),
        { level: COMPANIES_USERS_LEVEL.at(-1)?.id ?? 1 },
      ],
    });
  };

  const removeUser = (index: number) => {
    const new_users = formState.users?.filter((user, key) => index !== key);
    setFormState({ ...formState, users: new_users });
  };

  const updateUsers = (index: number, id: number, level: number) => {
    const new_user = findUser(id, users_array ?? []);

    const new_users = formState.users?.map((user, key) => {
      if (index == key && new_user) {
        return {
          id: new_user.id,
          name: new_user.name,
          level: level,
        };
      } else {
        return user;
      }
    });
    return new_users;
  };

  const getUsersOptions = () => {
    const users_ar = users_array?.filter(
      (item) => !formState.users?.find((user) => user.id === item.id)
    );
    const users_options = users_ar?.map((user) => {
      return {
        id: user.id,
        value: user.firstname + " " + user.lastname,
      };
    });
    return users_options;
  };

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

  const isUserNull = formState.users?.find((user) => user.id === undefined)
    ? true
    : false;

  const addIsDisable = () => {
    const users_ar = users_array?.filter(
      (item) => !formState.users?.find((user) => user.id === item.id)
    );
    if (
      !users_ar ||
      users_ar?.length === undefined ||
      users_ar?.length <= 0 ||
      isUserNull
    )
      return true;
    else return false;
  };

  return (
    <div className={className}>
      <div className="flex items-center py-2.5 mb-4 font-semibold border-b-[1px] border-grey-blue ">
        <Apartment className="fill-black w-5 h-5 mr-1 min-w-[20px] min-h-[20px] group-data-[disabled]:fill-grey-dark" />
        <span className="block first-letter:uppercase">
          {company
            ? LABELS.COMPANIES.update_company
            : LABELS.COMPANIES.new_company}
        </span>
      </div>

      <Form.Root className="FormRoot w-full" onSubmit={handleSubmit(onSubmit)}>
        <FormField className="mb-3" label={LABELS.INPUTS.ragione_sociale}>
          <Input
            className="w-full "
            formSubmit={formSubmit}
            control={control}
            rules={{ required: true }}
            name="ragione_sociale"
            type="text"
            value={formState.ragione_sociale}
            onChangeValue={(value) =>
              setFormState({ ...formState, ragione_sociale: value })
            }
            placeholder={LABELS.INPUTS.rag_soc_placeholder}
            required
          />
        </FormField>
        <div className="grid grid-cols-2 gap-x-4">
          <FormField className="mb-3" label={LABELS.INPUTS.partita_iva}>
            <Input
              className="w-full "
              formSubmit={formSubmit}
              control={control}
              rules={{ required: true }}
              name="partita_iva"
              type="text"
              value={formState.partita_iva}
              onChangeValue={(value) =>
                setFormState({ ...formState, partita_iva: value })
              }
              placeholder={LABELS.INPUTS.partita_iva_placeholder}
              required
            />
          </FormField>
          <FormField className="mb-3" label={LABELS.INPUTS.codice_fiscale}>
            <Input
              className="w-full "
              formSubmit={formSubmit}
              control={control}
              rules={{ required: true }}
              name="codice_fiscale"
              type="text"
              value={formState.codice_fiscale}
              onChangeValue={(value) =>
                setFormState({ ...formState, codice_fiscale: value })
              }
              placeholder={LABELS.INPUTS.codice_fiscale_placeholder}
              required
            />
          </FormField>
          <div>
            <FormField label={LABELS.INPUTS.tipologia}>
              <Select
                control={control}
                rules={{ required: true }}
                formSubmit={formSubmit}
                name="tipo_fattura"
                className="w-full "
                options={COMPANIES_INVOICES_TYPE.map((type) => {
                  return {
                    id: type.id,
                    value: type.descr,
                  };
                })}
                currentValue={findInvoincesType(formState.tipo_fattura)}
                onValueChange={(value) => {
                  setFormState({ ...formState, tipo_fattura: parseInt(value) });
                  setValue("tipo_fattura", parseInt(value));
                }}
                placeholder={LABELS.INPUTS.tipologia_placeholder}
                byId
                currentId={formState.tipo_fattura}
              />
            </FormField>
          </div>
        </div>

        <FormSectionTitle label={LABELS.INPUTS.sede_legale} />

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
                };
              })}
              update_items={(value) =>
                setFormState({
                  ...formState,
                  comune_legale: value && value?.length > 0 ? value : undefined,
                  provincia_legale:
                    cities_legale?.find((city) => city.id === id_comune_legale)
                      ?.province ?? formState.provincia_legale,
                  cap_legale:
                    cities_legale?.find((city) => city.id === id_comune_legale)
                      ?.zip ?? formState.cap_legale,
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
              <FormField className="mb-3" label={LABELS.INPUTS.indirizzo}>
                <Input
                  className="w-full "
                  formSubmit={formSubmit}
                  control={control}
                  rules={{ required: true }}
                  name="indirizzo_operativa"
                  type="text"
                  value={formState.indirizzo_operativa}
                  onChangeValue={(value) =>
                    setFormState({ ...formState, indirizzo_operativa: value })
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
                  name="provincia_operativa"
                  type="text"
                  value={formState.provincia_operativa}
                  onChangeValue={(value) =>
                    setFormState({ ...formState, provincia_operativa: value })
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

        <FormSectionTitle label={LABELS.INPUTS.fatturazione_elettronica} />

        <div className="grid grid-cols-2 gap-x-4">
          <FormField label={LABELS.INPUTS.regime_fiscale}>
            <Select
              control={control}
              rules={{ required: true }}
              formSubmit={formSubmit}
              name="dom_regime_fiscale_id"
              className="w-full "
              options={dom_regime_fiscale_array
                ?.filter((item) => item.is_active > 0)
                .map((item) => {
                  return {
                    id: item.id,
                    value: item.description,
                  };
                })}
              currentValue={findDomains(
                formState.dom_regime_fiscale_id,
                dom_regime_fiscale_array
              )}
              onValueChange={(value) => {
                setFormState({
                  ...formState,
                  dom_regime_fiscale_id: parseInt(value),
                });
                setValue("dom_regime_fiscale_id", parseInt(value));
              }}
              placeholder={LABELS.INPUTS.select_value}
              byId
              currentId={formState.dom_regime_fiscale_id}
            />
          </FormField>
          <FormField label={LABELS.INPUTS.pec}>
            <Input
              className="w-full "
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
              placeholder={LABELS.INPUTS.pec_placeholder}
            />
          </FormField>
        </div>

        <FormSectionTitle label={LABELS.INPUTS.iscrizione_rea} />

        <FormField label={LABELS.INPUTS.stato_liquidazione} className="mb-3">
          <Select
            control={control}
            name="dom_stato_liquidazione_id"
            className="w-full "
            options={dom_stato_liquidazione_array
              ?.filter((item) => item.is_active > 0)
              .map((item) => {
                return {
                  id: item.id,
                  value: item.description,
                };
              })}
            currentValue={findDomains(
              formState.dom_stato_liquidazione_id,
              dom_stato_liquidazione_array
            )}
            onValueChange={(value) =>
              setFormState({
                ...formState,
                dom_stato_liquidazione_id: parseInt(value),
              })
            }
            placeholder={LABELS.INPUTS.select_value}
            byId
            currentId={formState.dom_stato_liquidazione_id}
          />
        </FormField>

        <div className="grid grid-cols-2 gap-x-4">
          <FormField label={LABELS.INPUTS.ufficio}>
            <Input
              className="w-full "
              control={control}
              name="iscrizione_rea_ufficio"
              type="text"
              value={formState.iscrizione_rea_ufficio}
              onChangeValue={(value) =>
                setFormState({ ...formState, iscrizione_rea_ufficio: value })
              }
              placeholder={LABELS.INPUTS.ufficio_placeholder}
            />
          </FormField>
          <FormField label={LABELS.INPUTS.numero_rea}>
            <Input
              className="w-full "
              control={control}
              name="iscrizione_rea_numero"
              type="number"
              value={formState.iscrizione_rea_numero}
              onChangeValue={(value) =>
                setFormState({ ...formState, iscrizione_rea_numero: value })
              }
              placeholder={LABELS.INPUTS.numero_rea_placeholder}
            />
          </FormField>
        </div>

        <FormSectionTitle label={LABELS.INPUTS.contatti} />

        <div className="grid grid-cols-2 gap-x-4">
          <FormField label={LABELS.INPUTS.telefono}>
            <Input
              className="w-full  mb-3"
              formSubmit={formSubmit}
              control={control}
              rules={{
                valueAsNumber: true,
                required: true,
              }}
              name="telefono"
              type="string"
              value={formState.telefono}
              onChangeValue={(value) =>
                setFormState({ ...formState, telefono: value })
              }
              placeholder={LABELS.INPUTS.telefono_placeholder}
              required
            />
          </FormField>
          <FormField label={LABELS.INPUTS.mobile}>
            <Input
              className="w-full  mb-3"
              formSubmit={formSubmit}
              control={control}
              rules={{
                valueAsNumber: true,
              }}
              name="mobile"
              type="string"
              value={formState.mobile}
              onChangeValue={(value) =>
                setFormState({ ...formState, mobile: value })
              }
              placeholder={LABELS.INPUTS.mobile_placeholder}
            />
          </FormField>
          <FormField label={LABELS.INPUTS.email}>
            <Input
              className="w-full  mb-3"
              formSubmit={formSubmit}
              control={control}
              rules={{
                required: true,
                pattern: VALIDATE_EMAIL,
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
              className="w-full  mb-3"
              formSubmit={formSubmit}
              control={control}
              rules={{ required: true }}
              name="sito_web"
              type="text"
              value={formState.sito_web}
              onChangeValue={(value) =>
                setFormState({ ...formState, sito_web: value })
              }
              placeholder={LABELS.INPUTS.sito_web_placeholder}
              required
            />
          </FormField>
        </div>
        <FormField label={LABELS.INPUTS.iban}>
          <Input
            className="w-full "
            formSubmit={formSubmit}
            control={control}
            rules={{ required: true }}
            name="coordinate_bancarie"
            type="text"
            value={formState.coordinate_bancarie}
            onChangeValue={(value) =>
              setFormState({ ...formState, coordinate_bancarie: value })
            }
            placeholder={LABELS.INPUTS.iban_placeholder}
            required
          />
        </FormField>

        <FormSectionTitle label={LABELS.INPUTS.operatori} />

        {formState.users?.map((user, key) => (
          <div key={key} className="relative grid grid-cols-2 gap-4 mb-3">
            <button
              type="button"
              className={`absolute left-[-25px] top-1/2 translate-y-[-50%] ${
                formState.users && formState.users?.length <= 1 ? "hidden" : ""
              } `}
              onClick={(e) => {
                e.preventDefault();
                removeUser(key);
              }}
            >
              <Cancel className="fill-violet w-4 h-4 min-w-[16px] min-h-[16px]" />
            </button>
            <FormField>
              <Select
                control={control}
                className="w-full "
                options={getUsersOptions()}
                currentValue={
                  user.id
                    ? findUser(user.id, users_array)?.firstname +
                      " " +
                      findUser(user.id, users_array)?.lastname
                    : ""
                }
                onValueChange={(value) =>
                  setFormState({
                    ...formState,
                    users: updateUsers(key, parseInt(value), user.level),
                  })
                }
                placeholder={LABELS.INPUTS.operatore_placeholder}
                byId
                currentId={user.id}
              />
            </FormField>
            <FormField>
              <Select
                control={control}
                className="w-full "
                options={COMPANIES_USERS_LEVEL}
                currentValue={
                  COMPANIES_USERS_LEVEL.find((item) => item.id === user.level)
                    ?.value
                }
                onValueChange={(value) =>
                  user.id
                    ? setFormState({
                        ...formState,
                        users: updateUsers(key, user.id, parseInt(value)),
                      })
                    : null
                }
                byId
                disabled={!user.id}
                currentId={user.level}
              />
            </FormField>
          </div>
        ))}

        <IconButton
          label={LABELS.INPUTS.aggiungi_operatore}
          className={`text-violet ${addIsDisable() ? "opacity-50" : ""}`}
          disabled={addIsDisable()}
          onClick={(e) => {
            e.preventDefault();
            addUser();
          }}
        >
          <AddCircle className="w-4 h-4 min-w-[16px] min-h-[16px] fill-violet" />
        </IconButton>

        <Form.Submit asChild>
          <div className="flex justify-end mt-10">
            <Button
              type="submit"
              isLoading={isLoading}
              disabled={
                isLoading ||
                (formState.users && formState.users?.length > 1 && isUserNull)
              }
              className="w-[100px]"
              onClick={() => setFormSubmit(formSubmit ? false : true)}
            >
              <span>{LABELS.salva}</span>
            </Button>
          </div>
        </Form.Submit>
      </Form.Root>
      {/* <DevTool control={control}/> */}
    </div>
  );
};
