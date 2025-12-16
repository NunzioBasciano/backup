'use client';
import { useParams, useRouter } from 'next/navigation';
import WindowBox from '@/components/logged/WindowBox';
import React, { useEffect, useState } from 'react';
import { getProjectActions } from '@/helpers/projects';
import { Customer } from '@/types/logged/projects/projectProps';
import Header from '@/components/logged/Header';
import { Input, Select } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { municipalities } from '@/constants/registry/mnunicipalities';
import CustomButton from '@/components/logged/CustomButton';
import Content from '@/components/logged/Content';
import ProjectActionRender from '@/components/logged/projects/ProjectActionRender';
import Heading from '@/components/logged/Heading';
import TableHead from '@/components/logged/TableHead';
import { tableHeadBeneficiaries } from '@/constants/projects/tableHeadBeneficiaries';
import { ACTION_PAGE } from '@/constants/projects/actionpage';
import TabContentBody from '@/components/logged/users/TabContentBody';
import { ProjectActionProps } from '@/types/logged/projects/ProjectActionProps';
import { useSession } from 'next-auth/react';

function ProjectActionPage() {
  const { data: session, status } = useSession();
  const admin = session?.user.user_data.level_id === 1;
  const operator = session?.user.user_data.level_id === 2;
  const router = useRouter();
  const param = useParams();
  const id = Number(param.id);
  const actionId = Number(param.actionId);
  const [action, setAction] = useState<ProjectActionProps | null>(null);
  const [search, setSearch] = useState('');
  const [selectValue, setSelectValue] = useState(1);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearch(value);
  };

  useEffect(() => {
    const getData = async () => {
      const actions: ProjectActionProps | null = await getProjectActions(
        id,
        actionId,
        search,
      );
      setAction(actions);
    };
    getData();
  }, [id, actionId, search]);

  return (
    <WindowBox>
      <Header
        hasThreeChildren={true}
        title={action?.action.name || ''}
        children2={
          <div className="flex gap-[10px]">
            <Input
              className="rounded-[0px] py-[4px] border-[1px] border-gray_10 font-inter font-normal text-[16px] leading-[24px] tracking-[0px] w-[360px]"
              id={ACTION_PAGE.HEADER.INPUT.search_data}
              name={ACTION_PAGE.HEADER.INPUT.search_data}
              type={ACTION_PAGE.HEADER.INPUT.search_type}
              placeholder={ACTION_PAGE.HEADER.INPUT.search_placeholder}
              onChange={handleChange}
              required={true}
              prefix={<SearchOutlined className="!mr-[10px]" color="#0B0B0B" />}
            />
            {admin && (
              <Select
                dropdownStyle={{ borderRadius: '0px' }}
                className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
                defaultValue={1}
                style={{ width: '260px' }}
                onChange={(value) => {
                  setSelectValue(value);
                }}
                options={municipalities}
                aria-required
              />
            )}
            <CustomButton
              onCLick={() =>
                router.push(
                  `/projects/${id}/actions/${actionId}/beneficiary/add`,
                )
              }
              background="#271485"
              textColor="#F7F8FB"
              textButton={ACTION_PAGE.HEADER.add_beneficiary}
            />
          </div>
        }
      />
      <Content flexCol="flex-col" gap="gap-[10px]">
        {action && (
          <ProjectActionRender
            projectName={action?.project.name || ''}
            actionName={action?.action.name}
            amount={String(
              action.action.budgets?.find(
                (el) => el.municipality.id === selectValue,
              )?.amount || '0',
            )}
          />
        )}
        <Heading
          type="h2"
          title={ACTION_PAGE.CONTENT.beneficiaries}
          letterSpacing="tracking-[0px]"
        />
        <table className="w-full table-fixed">
          <TableHead headerColumn={tableHeadBeneficiaries} />
          <tbody className="align-baseline">
            {(action?.customers.data as unknown as Customer[])
              ?.filter((el) => el.municipality.id === selectValue)
              .map((item: Customer, i) => {
                return (
                  <TabContentBody
                    key={i}
                    id={item.id}
                    firstname={item.firstname}
                    lastname={item.lastname}
                    cf_code={item.cf_code}
                    status={item.customer_status}
                    municipalityName={item.municipality.descr}
                    totalAmount={String(item.services_total)}
                    type="10"
                  />
                );
              })}
          </tbody>
        </table>
      </Content>
    </WindowBox>
  );
}

export default ProjectActionPage;
