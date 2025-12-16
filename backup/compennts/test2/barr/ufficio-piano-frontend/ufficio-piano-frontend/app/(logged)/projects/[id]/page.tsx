'use client';
import Content from '@/components/logged/Content';
import Header from '@/components/logged/Header';
import HeaderLineSection from '@/components/logged/projects/HeaderLineSection';
import ProjectActionRender from '@/components/logged/projects/ProjectActionRender';
import ProjectQuoteMunicipality from '@/components/logged/projects/ProjectQuoteMunicipality';
import ProjectQuotesRender from '@/components/logged/projects/ProjectQuoteRender';
import TableHead from '@/components/logged/TableHead';
import TabContentBody from '@/components/logged/users/TabContentBody';
import WindowBox from '@/components/logged/WindowBox';
import { PROJECT_DETAIL_PAGE } from '@/constants/projects/projectDetailPage';
import {
  generateTableActions,
  tableHeadActions,
} from '@/constants/projects/tableHeadActions';
import { toEuroString } from '@/helpers';
import { getProject } from '@/helpers/projects';
import { ProjectProps } from '@/types/logged/projects/projectProps';
import { useSession } from 'next-auth/react';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';

function ProjectDetailPage() {
  const { data: session, status } = useSession();
  const municipality = session?.user.user_data.municipality_id;
  const municipalityName =
    municipality === 1
      ? 'Lentini'
      : municipality === 2
        ? 'Carlentini'
        : 'Francofonte';
  const admin = session?.user.user_data.level_id === 1;
  const operator = session?.user.user_data.level_id === 2;
  const param = useParams();
  const id = Number(param.id);
  const [project, setProject] = useState<ProjectProps | null>(null);

  useEffect(() => {
    const getData = async () => {
      const project: ProjectProps | null = await getProject(id);
      setProject(project);
    };
    getData();
  }, [id]);

  return (
    <WindowBox>
      {project && (
        <>
          <Header hasThreeChildren={true} title={project?.name}>
            <div className="font-inter font-normal text-[14px] leading-[18px] tracking-[0px] text-gray_40 flex gap-[4px] items-center">
              <div className="w-[8px] h-[8px] bg-gray_10 ml-[10px] mr-[6px]"></div>
              <div className="">CUP</div>
              <div className="text-gray_80">{project.cup}</div>
            </div>
          </Header>
          <Content flexCol="flex-col" gap="gap-[10px]">
            {admin ? (
              <ProjectQuotesRender
                totalAmount={toEuroString(project.amount)}
                QuotesArray={project.quotes}
              />
            ) : (
              <ProjectQuoteMunicipality
                municipalityName={municipalityName}
                amount={toEuroString(project.quotes[0].amount)}
              />
            )}
            <HeaderLineSection
              title={PROJECT_DETAIL_PAGE.project_actions}
              marginBottom="mb-[10px]"
            />
            <table className="w-full table-fixed">
              <TableHead
                headerColumn={
                  admin
                    ? tableHeadActions
                    : generateTableActions(municipalityName)
                }
              />
              <tbody className="align-baseline">
                {admin &&
                  project.actions &&
                  project.actions.map((item, i) => (
                    <TabContentBody
                      key={i}
                      id={id}
                      actionId={item.id}
                      type="9"
                      actionDescr={item.action_name}
                      lentiniAmount={toEuroString(
                        String(item.budgets[0]?.amount || 0),
                      )}
                      carlentiniAmount={toEuroString(
                        String(item.budgets[1]?.amount || 0),
                      )}
                      francofonteAmount={toEuroString(
                        String(item.budgets[2]?.amount || 0),
                      )}
                    />
                  ))}
                {operator &&
                  project.actions &&
                  project.actions.map((item, i) => (
                    <TabContentBody
                      key={i}
                      id={id}
                      actionId={item.id}
                      actionDescr={item.action_name}
                      municipalityAmount={item.budgets[0].amount}
                      type="11"
                    />
                  ))}
              </tbody>
            </table>
          </Content>
        </>
      )}
    </WindowBox>
  );
}

export default ProjectDetailPage;
