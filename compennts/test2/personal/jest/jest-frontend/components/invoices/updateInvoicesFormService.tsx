import {
  Checkbox,
  DialogListServices,
  FormField,
  IconButton,
  Input,
  Select,
} from "@/components";
import { LABELS } from "@/constants";
import { getPriceIva } from "@/helpers";
import AddCircle from "@/public/svg/add_circle.svg";
import Cancel from "@/public/svg/cancel.svg";
import Upload from "@/public/svg/upload.svg";
import { DomainsProps, InvoiceServicesProps, TailwindProps } from "@/types";
import { useEffect, useState } from "react";
import { Control, UseFormSetValue } from "react-hook-form";
import { useEffectOnce } from "usehooks-ts";

export interface UpdateInvoicesFormServiceProps extends TailwindProps {
  index: number;
  control: Control<any>;
  formSubmit?: boolean;
  setValue: UseFormSetValue<any>;
  id_client?: number;
  services?: InvoiceServicesProps[];
  currentService: InvoiceServicesProps;
  setFormState?: (id: number, rag_soc: string) => void;
  setCurrentService: (service: UpdateInvoiceServiceProps) => void;
  no_iva_type_array?: DomainsProps[];
  removeService: (id: number) => void;
  disabled?: boolean;
}

export interface UpdateInvoiceServiceProps extends InvoiceServicesProps {
  index: number;
}

export const UpdateInvoicesFormService = ({
  className,
  control,
  formSubmit,
  setValue,
  index,
  id_client,
  services,
  currentService,
  setFormState,
  setCurrentService,
  no_iva_type_array,
  removeService,
  disabled
}: UpdateInvoicesFormServiceProps) => {
  const [service, setService] = useState<UpdateInvoiceServiceProps>({
    ...currentService,
    index: index,
  });

  useEffectOnce(() => {
    setValue("dom_no_iva_type_id" + index, service.dom_no_iva_type_id);
  });

  useEffect(() => {
    setCurrentService(service);
  }, [service]);

  useEffect(() => {
    setService({ ...currentService, index: index });
  }, [services?.length, index]);

  useEffect(() => {
    setService({
      ...service,
      totale_non_ivato:
        service.prezzo_unitario && service.quantita
          ? service.prezzo_unitario * service.quantita
          : 0,
      totale:
        service.prezzo_unitario && service.quantita && service.percentuale_iva
          ? getPriceIva(
              service.prezzo_unitario,
              service.quantita,
              service.percentuale_iva
            )
          : service.prezzo_unitario && service.quantita
          ? service.prezzo_unitario * service.quantita
          : 0,
    });
    setCurrentService({
      ...service,
      totale_non_ivato:
        service.prezzo_unitario && service.quantita
          ? service.prezzo_unitario * service.quantita
          : 0,
      totale:
        service.prezzo_unitario && service.quantita && service.percentuale_iva
          ? getPriceIva(
              service.prezzo_unitario,
              service.quantita,
              service.percentuale_iva
            )
          : service.prezzo_unitario && service.quantita
          ? service.prezzo_unitario * service.quantita
          : 0,
    });
  }, [service.percentuale_iva, service.prezzo_unitario, service.quantita]);

  return (
    <div
      className={`relative px-2.5 pb-2.5 pt-5 border-[1px] border-grey-blue rounded mb-2.5`}
    >
      {/* ${service.service_id ? 'border-violet' : 'border-grey-blue'} */}
      <div className="grid grid-cols-2 gap-x-4">
        <div>
          <FormField
            className="mb-3"
            label={
              service.service_id
                ? LABELS.INPUTS.descrizione_servizio
                : LABELS.INPUTS.descrizione
            }
          >
            <Input
              className="w-full font-xs"
              formSubmit={formSubmit}
              control={control}
              rules={{ required: true }}
              name={"descrizione-" + index}
              type="text"
              value={service.descrizione}
              onChangeValue={(value) =>
                setService({ ...service, descrizione: value })
              }
              required
              disabled={disabled}
            />
          </FormField>
        </div>
        <div className="grid grid-cols-5 gap-x-4">
          <FormField className="mb-3 col-span-2" label={LABELS.INPUTS.prezzo}>
            <Input
              className="w-full font-xs text-right"
              formSubmit={formSubmit}
              control={control}
              rules={{
                valueAsNumber: true,
                required: true,
              }}
              name={"prezzo_unitario-" + index}
              type="number"
              value={service.prezzo_unitario}
              onChangeValue={(value) =>
                setService({
                  ...service,
                  prezzo_unitario: value ? parseFloat(value) : 0,
                })
              }
              required
              disabled={disabled}
            />
          </FormField>
          <FormField className="mb-3 col-span-1" label={LABELS.INPUTS.qnt}>
            <Input
              className="w-full font-xs text-center"
              formSubmit={formSubmit}
              control={control}
              rules={{
                valueAsNumber: true,
                required: true,
              }}
              name={"quantita-" + index}
              type="number"
              value={service.quantita}
              onChangeValue={(value) =>
                setService({
                  ...service,
                  quantita: value ? parseInt(value) : 0,
                })
              }
              required
              disabled={disabled}
            />
          </FormField>
          <FormField className="mb-3 col-span-2" label={LABELS.INPUTS.totale}>
            <Input
              className="w-full font-xs text-right"
              formSubmit={formSubmit}
              control={control}
              name={"totale_non_ivato-" + index}
              type="number"
              value={service.totale_non_ivato}
              onChangeValue={(value) =>
                setService({
                  ...service,
                  totale_non_ivato: value ? parseFloat(value) : 0,
                })
              }
              required
              disabled
            />
          </FormField>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-x-4 mb-3">
        <div className="flex items-end col-span-3">
          <Checkbox
            className="uppercase mb-2"
            id={`check_legate_operativa_${index}`}
            label={LABELS.INPUTS.inap_iva}
            checked={
              service.esente_iva && service.esente_iva > 0 ? true : false
            }
            onCheckedChange={(value) =>
              setService({
                ...service,
                esente_iva: value ? 1 : 0,
                percentuale_iva: value ? 0 : service.percentuale_iva,
              })
            }
            disabled={disabled}
          />
        </div>
        {service.esente_iva && service.esente_iva > 0 && no_iva_type_array ? (
          <FormField
            name={"dom_no_iva_type_id"}
            className=" col-span-7"
            label={LABELS.INPUTS.descrizione}
          >
            <Select
              control={control}
              rules={{
                required:
                  service.esente_iva && service.esente_iva > 0 ? true : false,
              }}
              formSubmit={formSubmit}
              name={"dom_no_iva_type_id" + index}
              className="w-full font-xs text-right"
              options={no_iva_type_array
                ?.filter((item) => item.is_active > 0)
                .map((item) => {
                  return {
                    id: item.id,
                    value: item.description,
                  };
                })}
              currentValue={
                no_iva_type_array.find(
                  (item) => item.id === service.dom_no_iva_type_id
                )?.description
              }
              onValueChange={(value) => {
                setService({ ...service, dom_no_iva_type_id: parseInt(value) });
                setValue("dom_no_iva_type_id" + index, parseInt(value));
              }}
              placeholder={LABELS.INPUTS.select_value}
              byId
              currentId={service.dom_no_iva_type_id}
              disabled={disabled}
            />
          </FormField>
        ) : (
          <div className=" col-span-7"></div>
        )}
        <FormField className=" col-span-2" label={LABELS.INPUTS.iva}>
          <Input
            className="w-full font-xs text-right"
            formSubmit={formSubmit}
            control={control}
            rules={{
              valueAsNumber: true,
              required:
                service.esente_iva && service.esente_iva > 0 ? true : false,
            }}
            name={"percentuale_iva-" + index}
            type="number"
            value={service.esente_iva && service.esente_iva > 0 ? 0 : service.percentuale_iva?.toString()}
            onChangeValue={(value) =>
              setService({
                ...service,
                percentuale_iva: value ? parseFloat(value) : 0,
              })
            }
            required={
              service.esente_iva && service.esente_iva > 0 ? true : false
            }
            disabled={service.esente_iva && service.esente_iva > 0 || disabled ? true : false}
          />
        </FormField>
      </div>
      <div className="grid grid-cols-2 gap-x-4">
        <FormField label={LABELS.INPUTS.totale_no_iva}>
          <Input
            className="w-full font-xs text-right"
            formSubmit={formSubmit}
            control={control}
            name={"totale_non_ivato-" + index}
            type="number"
            value={service.totale_non_ivato}
            onChangeValue={(value) =>
              setService({
                ...service,
                totale_non_ivato: value ? parseFloat(value) : 0,
              })
            }
            required
            disabled
          />
        </FormField>
        <FormField label={LABELS.INPUTS.totale}>
          <Input
            className="w-full font-xs text-right"
            formSubmit={formSubmit}
            control={control}
            name={"totale-" + index}
            type="number"
            value={service.totale}
            onChangeValue={(value) =>
              setService({ ...service, totale: value ? parseFloat(value) : 0 })
            }
            required
            disabled
          />
        </FormField>
      </div>
      <div className="flex items-center justify-between">
        { !disabled ?
          !service.service_id ? (
            <DialogListServices
              id_client={id_client}
              selectedServices={services}
              currentService={service}
              setService={setService}
              setFormState={setFormState}
            >
              <IconButton
                className="text-violet mt-2.5"
                label={LABELS.SERVICES.import_service}
              >
                <AddCircle className="fill-violet w-4 h-4 min-w-[16px] min-h-[16px]" />
              </IconButton>
            </DialogListServices>
          ) : (
            <IconButton
              className="text-grey-dark mt-2.5 pointer-events-none"
              label={LABELS.servizio_importato}
            >
              <Upload className="fill-grey-dark w-4 h-4 min-w-[16px] min-h-[16px]" />
            </IconButton>
          )
        : null }
        {services?.length && services?.length > 1 && !disabled ? (
          <IconButton
            className="text-violet mt-2.5"
            label={LABELS.delete_row}
            onClick={(e) => {
              e.preventDefault();
              removeService(service.index);
              setValue("dom_no_iva_type_id" + index, undefined);
            }}
          >
            <Cancel className="fill-violet w-4 h-4 min-w-[16px] min-h-[16px]" />
          </IconButton>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};
