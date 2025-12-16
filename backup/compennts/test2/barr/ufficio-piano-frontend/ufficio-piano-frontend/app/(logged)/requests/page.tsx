'use client';
import Header from '@/components/logged/Header';
import WindowBox from '@/components/logged/WindowBox';
import { REQUEST_PAGE } from '@/constants/requests/requests-page';
import { Input, Select } from 'antd';
import React, { useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import Content from '@/components/logged/Content';
import TableHead from '@/components/logged/TableHead';
import { tableHeadRequests } from '@/constants/requests/tableHeadRequests';
import TabContentBody from '@/components/logged/users/TabContentBody';
import { formattDate } from '@/helpers/function/formattDate';
import { useSession } from 'next-auth/react';
import { UseFetchProjectsList } from '@/helpers/projects';
import { generateProjectsSelect } from '@/helpers/function/generateProjectsSelect';
import PaginationComponent from '@/components/logged/PaginationComponent';
import { UseFetchVouchersRequests } from '@/helpers/requests';
import { useFetchDomains } from '@/helpers/domains';
import { toEuroString } from '@/helpers';

function RequestsPage() {
  const [projectId, setPprojectId] = useState(0);
  const [municipalitySelect, setMunicipalitySelect] = useState(0);
  const { data: session, status } = useSession();
  const { data: allProjects } = UseFetchProjectsList();
  const param = 'municipality';
  const { data: municipality } = useFetchDomains({ param });
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const {
    data: requests,
    total,
    totalPage,
    isFetching,
    refetch,
  } = UseFetchVouchersRequests({
    page,
    search,
    project_id: projectId,
    municipality_id: municipalitySelect,
  });
  const admin = session?.user.user_data.level_id === 1;
  const operator = session?.user.user_data.level_id === 2;
  const cooperative = session?.user.user_data.level_id === 3;

  return (
    <WindowBox
      footer={
        totalPage && totalPage > 1 ? (
          <PaginationComponent setPage={setPage} totalPage={totalPage} />
        ) : null
      }
    >
      <Header title={REQUEST_PAGE.HEADER.title}>
        <Input
          style={{ width: '360px' }}
          className="rounded-[0px] py-[4px] border-[1px] border-gray_10 font-inter font-normal text-[16px] leading-[24px] tracking-[0px] w-[360px]"
          type={REQUEST_PAGE.HEADER.INPUT.input_type}
          placeholder={REQUEST_PAGE.HEADER.INPUT.input_placeholder}
          onChange={(e) => setSearch(e.target.value)}
          required={true}
          prefix={<SearchOutlined className="!mr-[10px]" color="#0B0B0B" />}
        />

        {(admin || operator) && allProjects && (
          <Select
            style={{ width: '360px' }}
            className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
            showSearch
            placeholder={REQUEST_PAGE.HEADER.SELECT.select_placeholder}
            onChange={(value) => {
              setPprojectId(value);
            }}
            filterOption={false}
            options={generateProjectsSelect(allProjects || [])}
          />
        )}
        {admin && (
          <Select
            dropdownStyle={{ borderRadius: '0px' }}
            className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
            /*   defaultValue={1} */
            placeholder={'Tutti i comuni'}
            style={{ width: '260px' }}
            onChange={(value) => {
              setMunicipalitySelect(value);
            }}
            options={municipality?.map((item) => ({
              value: item.id,
              label: item.name,
            }))}
            aria-required
          />
        )}
      </Header>
      <Content>
        <table className="w-full table-fixed mt-[10px]">
          <TableHead headerColumn={tableHeadRequests} />
          <tbody>
            {requests &&
              requests.map((item, i) => (
                <TabContentBody
                  id={item.id}
                  key={i}
                  type="13"
                  cooperativeName={item.company.name}
                  projectName={item.project.name}
                  voucherCode={item.voucher_code}
                  dateStart_dateEnd={
                    formattDate(item.issue_date_from) +
                    ' - ' +
                    formattDate(item.issue_date_to)
                  }
                  totalAmount={toEuroString(item.amount)}
                  isCooperative={cooperative ? true : false}
                />
              ))}
          </tbody>
        </table>
      </Content>
    </WindowBox>
  );
}

export default RequestsPage;
