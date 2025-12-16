import {
  Button,
  ErrorAlert,
  FormField,
  Input,
  Select,
  SuccessAlert,
  Switch,
  TagLabel,
  TextArea,
} from "@/components";
import { LABELS } from "@/constants";
import { findDomains, getCurrentCompany } from "@/helpers";
import {
  UseFetchDomains,
  UsePostServicesType,
  UseUpdateServicesType,
} from "@/hooks";
import AddNotes from "@/public/svg/add_notes.svg";
import { ServicesTypeProps, TailwindProps } from "@/types";
import * as Form from "@radix-ui/react-form";
import { Session } from "next-auth";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useUpdateEffect } from "usehooks-ts";

export interface UpdateTypeServiceFormProps extends TailwindProps {
  session: Session;
  serviceType?: ServicesTypeProps;
  refetchType: () => void;
}

export const UpdateTypeServiceForm = ({
  className,
  session,
  serviceType,
  refetchType,
}: UpdateTypeServiceFormProps) => {
  const { data: dom_cat_service_type_array } =
    UseFetchDomains("cat_service_type");

  const [cat_service_type_id, set_cat_service_type_id] = useState(
    serviceType?.dom_cat_service_type_id
  );
  const [description, setDescription] = useState(serviceType?.description);
  const [note, setNote] = useState(serviceType?.note);
  const [isActive, setIsActive] = useState(
    serviceType?.is_active && serviceType?.is_active > 0
  );
  const [isLoading, setIsLoading] = useState(false);

  const [formSubmit, setFormSubmit] = useState(false);
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<{
    dom_cat_service_type_id?: Number;
    description?: string;
    note?: string;
    isActive?: number;
  }>({
    mode: "onBlur",
    defaultValues: {
      dom_cat_service_type_id: cat_service_type_id,
      description: description,
      note: note,
      isActive: isActive ? 1 : 0,
    },
  });

  const {
    updateServicesType,
    isSuccess: updateSuccess,
    isError: isUpdateError,
    error: updateError,
  } = UseUpdateServicesType(serviceType?.id);
  const {
    postServicesType,
    isSuccess: postSuccess,
    isError: isPostError,
    error: postError,
  } = UsePostServicesType();

  const onSubmit = (values: any, e: any) => {
    e.preventDefault();
    serviceType
      ? updateServicesType({
          dom_cat_service_type_id: cat_service_type_id,
          description: description,
          note: note,
          is_active: isActive ? 1 : 0,
          company_id: serviceType?.company_id,
        })
      : postServicesType({
          dom_cat_service_type_id: cat_service_type_id,
          description: description,
          note: note,
          is_active: isActive ? 1 : 0,
          company_id: parseInt(getCurrentCompany(session) ?? ""),
        });
    setIsLoading(true);
  };

  useUpdateEffect(() => {
    if (updateSuccess || postSuccess) {
      refetchType();
      setIsLoading(false);
      toast.success(<SuccessAlert />);
    }
  }, [updateSuccess, postSuccess]);

  useUpdateEffect(() => {
    if (isUpdateError || isPostError) {
      setIsLoading(false);

      if (updateError) {
        if (updateError?.response?.status === 304)
          toast.success(<SuccessAlert />);
      } else {
        toast.error(<ErrorAlert />);
      }
    }
  }, [isUpdateError, isPostError]);

  return (
    <div className={className}>
      <div className="flex items-center py-2.5 mb-4 font-semibold border-b-[1px] border-grey-blue ">
        <AddNotes className="fill-black w-5 h-5 mr-1 min-w-[20px] min-h-[20px] group-data-[disabled]:fill-grey-dark" />
        <span className="block first-letter:uppercase">
          {serviceType
            ? LABELS.SERVICES.update_service
            : LABELS.SERVICES.create_new_service}
        </span>
      </div>

      <Form.Root className="FormRoot w-full" onSubmit={handleSubmit(onSubmit)}>
        <FormField className="mb-3" label={LABELS.macro}>
          <Select
            control={control}
            rules={{ required: true }}
            formSubmit={formSubmit}
            name="dom_cat_service_type_id"
            className="w-full font-xs"
            options={dom_cat_service_type_array?.map((item) => {
              return {
                id: item.id,
                value: item.description,
              };
            })}
            currentValue={findDomains(
              cat_service_type_id,
              dom_cat_service_type_array
            )}
            onValueChange={(value) => {
              set_cat_service_type_id(parseInt(value));
              {
                setValue("dom_cat_service_type_id", parseInt(value));
              }
            }}
            placeholder={LABELS.INPUTS.select_value}
            byId
            currentId={cat_service_type_id}
          />
        </FormField>
        <FormField className="mb-3" label={LABELS.SERVICES.servizio}>
          <Input
            className="w-full font-xs"
            formSubmit={formSubmit}
            control={control}
            rules={{ required: true }}
            name="description"
            type="text"
            value={description}
            onChangeValue={(value) => setDescription(value)}
            placeholder={LABELS.SERVICES.servizio_placeholder}
            required
          />
        </FormField>
        <FormField className="mb-3" label={LABELS.SERVICES.note}>
          <TextArea
            formSubmit={formSubmit}
            control={control}
            rules={{ required: true }}
            name="note"
            className="w-full font-xs"
            value={note}
            onChangeValue={(value) => setNote(value)}
            required
          />
        </FormField>

        <FormField className="mb-3" label={LABELS.INPUTS.stato}>
          <div className="flex items-center">
            <Switch
              defaultChecked={isActive || false}
              onCheckedChange={(value) => setIsActive(value)}
              id={LABELS.INPUTS.stato}
            />
            <TagLabel className="uppercase ml-2">
              {isActive ? LABELS.SERVICES.attivo : LABELS.SERVICES.non_attivo}
            </TagLabel>
          </div>
        </FormField>

        <Form.Submit asChild>
          <div className="flex justify-end">
            <Button
              type="submit"
              isLoading={isLoading}
              disabled={isLoading}
              className="w-[100px]"
              onClick={() => setFormSubmit(formSubmit ? false : true)}
            >
              <span>{LABELS.salva}</span>
            </Button>
          </div>
        </Form.Submit>
      </Form.Root>
    </div>
  );
};
