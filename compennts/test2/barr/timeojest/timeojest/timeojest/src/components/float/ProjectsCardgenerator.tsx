import React from "react";
import ProjectRender from "./ProjectRender";
import { ProjectsCardGeneratorProps } from "../../interfaces/float/dashboard/ProjectsCardgeneratorProps";

function ProjectsCardGenerator(props: ProjectsCardGeneratorProps) {
  const { title, type } = props;
  const projects: any[] = Object.entries(type);

  return (
    <div className="px-[20px] pt-[20px] bg-white rounded-[4px] border-[1px] border-gray100 shadow-[0px_4px_12px_0px_var(--tw-shadow-color)] shadow-gray100">
      <h2 className="mb-[20px] font-semibold text-[20px] leading-[12px] tracking-[-1px] text-gray500">
        {title}
      </h2>
      {type &&
        projects.map((item, i) => {
          return (
            <div key={i} className=" mb-[20px]">
              <div className="mb-[20px] flex items-center gap-[20px]">
                <span className="font-ibm font-normal text-[12px] leading-[16px] tracking-[0%] text-gray400 uppercase">
                  {item[0]}
                </span>
                <div className="border-b-[1px] border-dashed border-gray100 flex-grow-[1]"></div>
              </div>
              <ProjectRender projects={item[1]} />
            </div>
          );
        })}
    </div>
  );
}

export default ProjectsCardGenerator;
