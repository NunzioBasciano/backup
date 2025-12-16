import { toEuroString } from '@/helpers';
import { ProjectActionRenderProps } from '@/types/logged/projects/projectActionRenderProps';
import React from 'react';

function ProjectActionRender(props: ProjectActionRenderProps) {
  const { projectName, actionName, amount } = props;
  return (
    <div className="w-full bg-lavender_10 border-[1px] border-lavender_base flex items-center justify-between mb-[10px] py-[10px] px-[20px]">
      <div className="text-[12px] leading-[12px] text-indigo_40 font-inter font-normal tracking-[0px]">
        {projectName} - {actionName}
      </div>
      <div className="text-[28px] leading-[32px] text-gray_100">
        {toEuroString(amount)}
      </div>
    </div>
  );
}

export default ProjectActionRender;
