'use client';
import React, { useEffect, useState } from 'react';
import FormRow from '../projects/FormRow';
import FormInputBox from '../FormInputBox';
import { Select } from 'antd';
import { SERVICE_DYNAMIC_SECTIONS } from '@/constants/projects/serviceDynamicSection';
import { UpdateFormDataProps } from '@/types/logged/projects/serviceFormDataProps';
import { generateServicesVoucherArray } from '@/helpers/function/generateServicesVoucherArray';
import { toEuroString } from '@/helpers';
import ButtonMinus from '../ButtonMinus';

export interface BeneficiaryServices {
  project_customer_service_id: number;
  service_name: string;
  hours: number;
  total: number;
}

interface ObjectProps {
  project_customer_service_id: number;
  service_name: string;
  hours: number;
  hour_cost: number;
}
interface ServiceDynamicSectionVoucherProps {
  services: BeneficiaryServices[];
  setService: React.Dispatch<React.SetStateAction<Record<number, any>>>;
  index: number;
  onRemove: () => void;
  object?: ObjectProps;
}

function ServiceDynamicSectionVoucher(
  props: ServiceDynamicSectionVoucherProps,
) {
  const { services, setService, index, object } = props;
  const [form, setForm] = useState({
    project_customer_service_id: 1,
    service_name: '',
    hours: 0,
    hour_cost: 0,
  });

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const updatedForm = {
      ...form,
      [name]: Number(value),
    };
    updateParentState(updatedForm);
  };

  const handleSelectChange = (value: number | string, option: any) => {
    if (!option || Array.isArray(option)) return;

    const updatedForm = {
      ...form,
      project_customer_service_id: Number(value),
      service_name: option.label,
      hours: option.hours,
      hour_cost: option.hour_cost,
    };
    updateParentState(updatedForm);
  };

  const updateParentState = (updatedForm: UpdateFormDataProps) => {
    setForm(updatedForm);
  };

  useEffect(() => {
    if (form.service_name !== '')
      setService((prev) => ({
        ...prev,
        [index]: form,
      }));
  }, [form, index, setService]);

  useEffect(() => {
    if (object) {
      setForm({
        project_customer_service_id: object.project_customer_service_id,
        service_name: object.service_name,
        hours: object.hours,
        hour_cost: object.hour_cost,
      });
    }
  }, []);

  return (
    <>
      {index !== null && (
        <FormRow>
          <FormInputBox width="w-[]" title="Servizio associato">
            <Select
              {...(object !== undefined
                ? { defaultValue: form?.project_customer_service_id }
                : { placeholder: 'Seleziona servizio' })}
              dropdownStyle={{ borderRadius: '0px' }}
              className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
              style={{ width: '500px' }}
              onChange={(value, option) => handleSelectChange(value, option)}
              options={generateServicesVoucherArray(services)}
              aria-required
            />
          </FormInputBox>
          <FormInputBox
            width="w-[25%]"
            onChange={handleInputChange}
            title="Numero di ore"
            name="hours"
            placeHolder="Ore"
            dataValue={form.hours !== 0 ? String(form.hours) : ''}
          />
          <FormInputBox
            width="w-[25%]"
            onChange={handleInputChange}
            title={SERVICE_DYNAMIC_SECTIONS.total_hourly_cost_label}
            name={SERVICE_DYNAMIC_SECTIONS.total_hourly_cost_data}
            placeHolder={SERVICE_DYNAMIC_SECTIONS.total_hourly_cost_placeholder}
            dataValue={
              object
                ? toEuroString(String(object.hours * object.hour_cost))
                : form.hours !== 0 && form.hour_cost
                  ? toEuroString(String(form.hour_cost * form.hours))
                  : undefined
            }
          />
        </FormRow>
      )}
      {index !== null && (
        <ButtonMinus
          onclick={(e) => {
            e.preventDefault();
            props.onRemove();
          }}
        />
      )}
    </>
  );
}

export default ServiceDynamicSectionVoucher;
