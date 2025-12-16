'use client';
import Content from '@/components/logged/Content';
import Header from '@/components/logged/Header';
import Heading from '@/components/logged/Heading';
import LinkCustom from '@/components/logged/LinkCustom';
import TableHead from '@/components/logged/TableHead';
import TabContentBody from '@/components/logged/users/TabContentBody';
import WindowBox from '@/components/logged/WindowBox';
import PaginationComponent from '@/components/logged/PaginationComponent';
import { tableHeadProjects } from '@/constants/projects/tableHeadProjects';
import { UseFetchProjects } from '@/helpers/projects';
import { useEffect, useState } from 'react';
import { getQuotes } from '@/helpers/function/getQuote';
import { toEuroString } from '@/helpers';
import { formattDate } from '@/helpers/function/formattDate';
import { useSession } from 'next-auth/react';
import { tableHeadProjectsOperator } from '@/constants/projects/tableHeadProjectsOperator';
import { PROJECT_PAGE } from '@/constants/projects/projectPage';
import CustomButton from '@/components/logged/CustomButton';
import { useRouter } from 'next/navigation';

function ProjectsPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const admin = session?.user.user_data.level_id === 1;
  const operator = session?.user.user_data.level_id === 2;

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const {
    data: projects,
    total,
    perPage,
    isFetching,
    refetch,
  } = UseFetchProjects({ page });

  useEffect(() => {
    if (total && perPage) {
      setTotalPages(Math.ceil(total / perPage));
    }
  }, [total, perPage]);

  return (
    <>
      {admin && (
        <WindowBox
          isEnd={false}
          footer={
            <PaginationComponent setPage={setPage} totalPage={totalPages} />
          }
        >
          <Header title={PROJECT_PAGE.HEADER.title}>
            <div className="header flex items-center gap-[10px]">
              <CustomButton
                background="#271485"
                textColor="#F7F8FB"
                onCLick={() => {
                  router.push('/projects/new');
                }}
                textButton={PROJECT_PAGE.HEADER.new_project_button}
              />
            </div>
          </Header>
          <Content flexCol="flex-col" gap="gap-[10px]">
            <Heading
              type="h2"
              title={PROJECT_PAGE.CONTENT.projects_list}
              letterSpacing="tracking-[0px]"
            />

            <table className="w-full table-fixed  mt-[10px]">
              <TableHead headerColumn={tableHeadProjects} />
              <tbody className="align-baseline">
                {projects &&
                  projects.map((item, i) => (
                    <TabContentBody
                      id={item.id}
                      key={i}
                      type="5"
                      projectName={item.name}
                      cup={item.cup}
                      dateStart_dateEnd={
                        formattDate(item.date_from) +
                        ' - ' +
                        formattDate(item.date_to)
                      }
                      totalAmount={toEuroString(item.amount)}
                      lentiniAmount={toEuroString(getQuotes(item.quotes, 1))}
                      carlentiniAmount={toEuroString(getQuotes(item.quotes, 2))}
                      francofonteAmount={toEuroString(
                        getQuotes(item.quotes, 3),
                      )}
                      status={item.status}
                    />
                  ))}
              </tbody>
            </table>
          </Content>
        </WindowBox>
      )}
      {operator && (
        <WindowBox
          footer={
            <PaginationComponent setPage={setPage} totalPage={totalPages} />
          }
        >
          <Header title={PROJECT_PAGE.HEADER.title} />

          <Content flexCol="flex-col" gap="gap-[20px]">
            <Heading
              type="h2"
              title={PROJECT_PAGE.CONTENT.projects_list}
              letterSpacing="tracking-[0px]"
            />
            <table className="w-full table-fixed">
              <TableHead headerColumn={tableHeadProjectsOperator} />
              <tbody className="align-baseline">
                {projects &&
                  projects.map((item, i) => (
                    <TabContentBody
                      id={item.id}
                      key={i}
                      type="7"
                      projectName={item.name}
                      cup={item.cup}
                      dateStart_dateEnd={
                        formattDate(item.date_from) +
                        ' - ' +
                        formattDate(item.date_to)
                      }
                      totalAmount={toEuroString(item.amount)}
                      lentiniAmount={toEuroString(getQuotes(item.quotes, 1))}
                      carlentiniAmount={toEuroString(getQuotes(item.quotes, 2))}
                      francofonteAmount={toEuroString(
                        getQuotes(item.quotes, 3),
                      )}
                      status={item.status}
                    />
                  ))}
              </tbody>
            </table>
          </Content>
        </WindowBox>
      )}
    </>
  );
}

export default ProjectsPage;
