import { toEuroString } from '@/helpers';
import { ProjectCardMunicipalityRowProps } from '@/types/logged/projects/projectCardMunicipalityRowProps';
import React from 'react';

function ProjectCardMunicipalityRow(props: ProjectCardMunicipalityRowProps) {
  const { label, amount, isLastChild } = props;
  return (
    <>
      {amount && (
        <div
          className={`px-[20px] py-[10px] ${!isLastChild ? 'border-b-[1px] border-b-lavender_base' : ''}`}
        >
          <h6 className="text-[12px] leading-[100%] text-indigo_40">{label}</h6>
          <div className="text-[20px] leading-[32px] text-gray_100">
            {amount !== null && toEuroString(amount)}
          </div>
        </div>
      )}
    </>
  );
}

export default ProjectCardMunicipalityRow;
