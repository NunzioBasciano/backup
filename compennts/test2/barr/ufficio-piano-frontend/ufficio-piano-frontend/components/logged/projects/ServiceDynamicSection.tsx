'use client';
import React, { useState } from 'react';
import FormRow from './FormRow';
import FormInputBox from '../FormInputBox';
import { Select } from 'antd';
import { toEuroString } from '@/helpers';
import { ServiceFormDataProps } from '@/types/logged/projects/serviceFormDataProps';
import { SERVICE_DYNAMIC_SECTIONS } from '@/constants/projects/serviceDynamicSection';
import { ServicesSelectProps } from '@/types/logged/projects/servicesSelectProps';
import ButtonMinus from '../ButtonMinus';
import { SelectProps } from '@/types/logged/selectProps';

export interface ServiceDynamicSectionProps {
  professionalFigures: SelectProps[];
  services: ServicesSelectProps[];
  index: number;
  hourlyCost?: string;
  hourlyCount?: string;
  setService: React.Dispatch<
    React.SetStateAction<Record<number, ServiceFormDataProps>>
  >;
  onRemove: () => void;
}

function ServiceDynamicSection(props: ServiceDynamicSectionProps) {
  const { professionalFigures, services, index, setService, onRemove } = props;
  const [form, setForm] = useState({
    id_service: 1,
    professional_id: 1,
    hour_cost: 0,
    hours: 0,
  });

  const updateParentState = (updatedForm: ServiceFormDataProps) => {
    setForm(updatedForm);
    setService((prev) => ({
      ...prev,
      [index]: updatedForm,
    }));
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const updatedForm = {
      ...form,
      [name]: Number(value),
    };
    updateParentState(updatedForm);
  };

  const handleSelectChange = (
    name: keyof ServiceFormDataProps,
    value: number,
  ) => {
    const updatedForm = {
      ...form,
      [name]: value,
    };
    updateParentState(updatedForm);
  };

  const getTotal = (hours: number, hour_cost: number) => {
    return String(hours * hour_cost);
  };

  return (
    /*     1° figlio: 25.69%
2° figlio: 25.69%
3° figlio: 16.67%
4° figlio:  9.72%
5° figlio: 22.22% */
    <>
      <FormRow>
        <FormInputBox
          width="w-[25.69%]"
          title={SERVICE_DYNAMIC_SECTIONS.professional_id_label}
        >
          <Select
            value={form.professional_id}
            dropdownStyle={{ borderRadius: '0px' }}
            className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
            style={{ width: '100%' }}
            onChange={(value) => handleSelectChange('professional_id', value)}
            options={professionalFigures}
            aria-required
          />
        </FormInputBox>
        <FormInputBox
          width="w-[25.69%]"
          title={SERVICE_DYNAMIC_SECTIONS.id_service_label}
        >
          <Select
            className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
            placeholder="Seleziona servizio"
            style={{ width: '100%' }}
            onChange={(value) =>
              handleSelectChange('id_service', Number(value))
            }
            options={services}
          />
        </FormInputBox>
        <FormInputBox
          width="w-[14%]"
          onChange={handleInputChange}
          title={SERVICE_DYNAMIC_SECTIONS.hour_cost_label}
          name={SERVICE_DYNAMIC_SECTIONS.hour_cost_data}
          placeHolder={SERVICE_DYNAMIC_SECTIONS.hour_cost_placeholder}
          dataValue={
            form.hour_cost === 0 ? undefined : form.hour_cost.toString()
          }
        />
        <FormInputBox
          width="w-[15%]"
          onChange={handleInputChange}
          title={SERVICE_DYNAMIC_SECTIONS.hours_label}
          name={SERVICE_DYNAMIC_SECTIONS.hours_data}
          placeHolder={SERVICE_DYNAMIC_SECTIONS.hours_placeholder}
          dataValue={form.hours === 0 ? undefined : form.hours.toString()}
        />
        <FormInputBox
          width="w-[20%]"
          onChange={handleInputChange}
          title={SERVICE_DYNAMIC_SECTIONS.total_hourly_cost_label}
          name={SERVICE_DYNAMIC_SECTIONS.total_hourly_cost_data}
          placeHolder={SERVICE_DYNAMIC_SECTIONS.total_hourly_cost_placeholder}
          dataValue={toEuroString(getTotal(form.hours, form.hour_cost))}
        />
      </FormRow>
      <ButtonMinus
        onclick={(e) => {
          e.preventDefault();
          props.onRemove();
        }}
      />
    </>
  );
}

export default ServiceDynamicSection;
