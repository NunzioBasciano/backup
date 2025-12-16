import { ProjectRenderprops } from "@/interfaces/float/dashboard/ProjectRenderprops";
import Link from "next/link";
import React from "react";

function ProjectRender(props: ProjectRenderprops) {
  const { projects } = props;
  return (
    <>
      {projects &&
        projects.map((item, i) => (
          <Link
            className="group block"
            href={`/float/projects/${item.project_id}`}
            key={i}
          >
            <div className="flex justify-between mb-[10px]">
              <div
                style={
                  item.color ? { borderLeftColor: `#${item.color}` } : undefined
                }
                className="px-[10px] border-l-2 border-[#D9D9D9]"
              >
                <h4 className="font-normal text-[14px] leading-[18px] tracking-[0%] text-gray600 group-hover:underline">
                  {item.name}
                </h4>
              </div>
              <div className="">
                <p className="font-ibm font-normal text-[14px] leading-[18px] tracking-[0%] text-gray-600 uppercase">
                  {item.clientName ? item.clientName : "-"}
                </p>
              </div>
            </div>
          </Link>
        ))}
    </>
  );
}

export default ProjectRender;
