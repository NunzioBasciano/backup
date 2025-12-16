import { fetchClients } from "@/action/float/clients/fetchClients";
import { fetchPeople } from "@/action/float/people/fetchPeople";
import { fetchProjects } from "@/action/float/projects/fetchProjects";
import { FLOAT_PAGE } from "@/app/common/constant";
import CardGenerator from "@/components/float/CardGenerator";
import ProjectsCardGenerator from "@/components/float/ProjectsCardgenerator";
import { getClient } from "@/function/getClient";
import { ClientProps } from "@/interfaces/float/clients/ClientProps";
import { reduceProjectsProps } from "@/interfaces/float/dashboard/reduceProjectsProps";
import { PersonProps } from "@/interfaces/float/people/PersonProps";
import { ProjectProps } from "@/interfaces/float/projects/ProjectProps";
import Link from "next/link";
import React from "react";

async function FloatPage() {
  const reduceProjects = (
    projectsArray: ProjectProps[]
  ): reduceProjectsProps => {
    const statuses: reduceProjectsProps = {
      draft: [],
      tentative: [],
      confirmed: [],
    };
    for (let i = 0; i < projectsArray.length; i++) {
      if (projectsArray[i].status === 0) {
        const clientName = getClient(clients, projectsArray[i]);
        const item = { ...projectsArray[i], clientName };
        statuses.draft.push(item);
      } else if (projectsArray[i].status === 1) {
        const clientName = getClient(clients, projectsArray[i]);
        const item = { ...projectsArray[i], clientName };
        statuses.tentative.push(item);
      } else {
        const clientName = getClient(clients, projectsArray[i]);
        const item = { ...projectsArray[i], clientName };
        statuses.confirmed.push(item);
      }
    }
    return statuses;
  };

  const people: PersonProps[] = await fetchPeople();
  const filteredPeople = people?.filter((el) => el.people_type_id === 1);
  const projects: ProjectProps[] = await fetchProjects();
  const activeProjects: ProjectProps[] = projects.filter(
    (el) => el.active === 1
  );
  const clients: ClientProps[] = await fetchClients();
  const formattedProjects = reduceProjects(activeProjects);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[20px]">
      <ProjectsCardGenerator
        title={FLOAT_PAGE.PROGETTI}
        type={formattedProjects}
      />

      <Link href={"/float/logged"}>
        <CardGenerator
          title={FLOAT_PAGE.ATTIVITA}
          type="PERSON"
          peopleArray={filteredPeople}
        />
      </Link>
    </div>
  );
}

export default FloatPage;
