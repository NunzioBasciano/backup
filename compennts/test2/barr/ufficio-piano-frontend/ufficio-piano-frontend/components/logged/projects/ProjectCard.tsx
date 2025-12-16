import React from 'react';
import ArrowRightImage from '../../../public/arrow_right_alt.svg';
import { PROJECT_CARD } from '@/constants/projects/projectCard';
import { toEuroString } from '@/helpers';
import ProjectCardMunicipalityRow from './ProjectCardMunicipalityRow';
import { ProjectCardProps } from '@/types/logged/projects/projectCardProps';
import Image from 'next/image';

function ProjectCard(props: ProjectCardProps) {
  const {
    name,
    cupCode,
    totalAmount,
    lentiniAmount,
    carlentiniAmount,
    francofonteAmount,
  } = props;
  return (
    <div className="bg-lavender_10 border-[1px] border-lavender_base font-inter font-normal tracking-[0px] w-full">
      {/* Prima riga */}
      <div className="flex justify-between items-center py-[10px] px-[20px] border-b-[1px] border-b-lavender_base">
        <h3 className=" text-[16px] leading-[20px] text-gray_100">{name}</h3>
        <div className="flex justify-between items-center gap-[4px]">
          <div className="text-[14px] leading-[14px]  text-indigo_40">
            {PROJECT_CARD.CUP}
          </div>
          <div className=" text-[14px] leading-[18px] text-gray_80">
            {cupCode}
          </div>
        </div>
      </div>

      {/* Seconda riga */}
      <div className="flex">
        <div className="flex flex-col items-center justify-center px-[56px] pb-[45px] border-r-[1px] border-r-lavender_base">
          <Image
            className="mt-[16px]"
            alt={`login image`}
            width={100}
            height={100}
            src="/dashboard.svg"
            priority={true}
          />
          <h4 className="text-[12px] leading-[12px] text-indigo_40">
            {PROJECT_CARD.TOTAL_AMOUNT}
          </h4>
          <h5 className="font-medium text-[28px] leading-[100%] text-gray_100">
            {toEuroString(totalAmount)}
          </h5>
        </div>
        <div className="flex flex-col w-full">
          {lentiniAmount !== null && (
            <ProjectCardMunicipalityRow
              label={PROJECT_CARD.QUOTES.lentini_municipality}
              amount={lentiniAmount || null}
            />
          )}
          {carlentiniAmount !== null && (
            <ProjectCardMunicipalityRow
              label={PROJECT_CARD.QUOTES.carlentini_municipality}
              amount={carlentiniAmount || null}
            />
          )}
          {francofonteAmount !== null && (
            <ProjectCardMunicipalityRow
              label={PROJECT_CARD.QUOTES.francofonte_municipality}
              amount={francofonteAmount || null}
              isLastChild={true}
            />
          )}
        </div>
      </div>

      {/* Seconda riga */}
      <div className="px-[20px] py-[10px] border-t-[1px] border-t-lavender_base flex justify-end text-[14px] leading-[18px] tracking-[-0.5px] text-indigo_base">
        <div className="flex items-center">
          <div className="mr-[7.38px]"> {PROJECT_CARD.SHOW_DETAIL}</div>
          <ArrowRightImage className="w-[11.25px] h-[8.48px] fill-indigo_base" />
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
