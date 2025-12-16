import { ProjectQuoteMunicipalityprops } from '@/types/logged/projects/projectQuoteMunicipalityprops';
import React from 'react';

function ProjectQuoteMunicipality(props: ProjectQuoteMunicipalityprops) {
  const { municipalityName, amount } = props;
  return (
    <div className="w-full bg-lavender_10 border-[1px] border-lavender_base flex items-center justify-between mb-[10px] py-[10px] px-[20px]">
      <div className="text-[12px] leading-[12px] text-indigo_40 font-inter font-normal tracking-[0px]">
        Quota Comune di {municipalityName}
      </div>
      <div className="text-[28px] leading-[32px] text-gray_100">{amount}</div>
    </div>
  );
}

export default ProjectQuoteMunicipality;
