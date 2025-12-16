'use client';
import { ServiceFormDataProps } from '@/types/logged/projects/serviceFormDataProps';
import React, { useEffect, useState } from 'react';
import CardRow from '../CardRow';
import { toEuroString } from '@/helpers';
import { getTotal } from '@/helpers/function/getTotal';
import { getProfessional } from '@/helpers/professional';
import { SelectProps } from '@/types/logged/selectProps';

interface NewBeneficiaryCardProps {
  projectName: string;
  beneficiaryName: string;
  serviceArray?: ServiceFormDataProps[];
}

function NewBeneficiaryCard(props: NewBeneficiaryCardProps) {
  const { projectName, beneficiaryName, serviceArray } = props;
  console.log(serviceArray);
  const [professionalFigures, setProfessionalFigures] = useState<SelectProps[]>(
    [],
  );

  useEffect(() => {
    const getData = async () => {
      const professional = await getProfessional();
      const ProfessionalFiguresSelect = professional?.map((item) => ({
        value: item.id,
        label: item.descr,
      }));
      if (ProfessionalFiguresSelect) {
        setProfessionalFigures(ProfessionalFiguresSelect);
      }
    };
    getData();
  }, []);

  return (
    <div className="bg-lavender_10 border-[1px] border-lavender_base whitespace-nowrap font-inter font-normal tracking-[0px] min-w-[360px] max-h-fit">
      <div className="flex flex-col gap-[10px] py-[10px] px-[20px]">
        <div className=" text-[16px] leading-[20px] text-gray_100">
          {projectName}
        </div>
      </div>
      {beneficiaryName && (
        <div className="flex flex-col gap-[10px] border-t-[1px] border-t-lavender_base border-b-[1px] border-b-lavender_base py-[10px] px-[20px]">
          <div className=" text-[16px] leading-[20px] text-gray_100">
            {beneficiaryName}
          </div>
        </div>
      )}

      {serviceArray?.length !== 0 &&
        serviceArray?.map((item, i) => (
          <CardRow
            key={i}
            firstChild={
              professionalFigures.find(
                (el) => el.value === item.professional_id,
              )?.label || ''
            }
            secondChild={String(item.hours)}
            thirdChild={toEuroString(String(item.hours * item.hour_cost))}
          />
        ))}
      {serviceArray?.length !== 0 && (
        <div className="flex items-center justify-between gap-[10px]  py-[10px] px-[20px] border-t-[1px] border-t-lavender_base">
          <div className=" text-[12px] leading-[16px] text-indigo_40">
            Importo totale assegnato
          </div>
          <div className=" text-[20px] leading-[32px] text-right text-gray_100">
            {serviceArray && getTotal(serviceArray)}
          </div>
        </div>
      )}
    </div>
  );
}

export default NewBeneficiaryCard;
