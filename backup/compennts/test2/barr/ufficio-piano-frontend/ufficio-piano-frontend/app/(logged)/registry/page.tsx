'use client';
import Header from '@/components/logged/Header';
import WindowBox from '@/components/logged/WindowBox';
import { Input, Pagination, Select } from 'antd';
import React, { useEffect, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import Content from '@/components/logged/Content';
import TableHead from '@/components/logged/TableHead';
import { tableHeadRegistry } from '@/constants/registry/tableHeadRegistry';
import TabContentBody from '@/components/logged/users/TabContentBody';
import LinkCustom from '@/components/logged/LinkCustom';
import { getCustomers } from '@/helpers/customers';
import PaginationComponent from '@/components/logged/PaginationComponent';
import { CustomersProps } from '@/types/logged/registry/CustomersProps';
import { CustomerPaginationResponsProps } from '@/types/logged/registry/CustomerPaginationResponse';
import { useSession } from 'next-auth/react';
import CustomButton from '@/components/logged/CustomButton';
import { municipalities } from '@/constants/registry/mnunicipalities';
import { REGISTRY_PAGE } from '@/constants/registry/registryPage';
import { useRouter } from 'next/navigation';

const itemsPerPage = 18;

function RegistryPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const admin = session?.user.user_data.level_id === 1;
  const operator = session?.user.user_data.level_id === 2;
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [data, setData] = useState<CustomerPaginationResponsProps | null>(null);
  const [customers, setCustomers] = useState<CustomersProps[] | null>(null);
  const [selectValue, setSelectValue] = useState(null);
  const [page, setPage] = useState(1);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearch(value);
  };

  useEffect(() => {
    const getData = async () => {
      if (selectValue !== null) {
        const data: CustomerPaginationResponsProps | null = await getCustomers(
          setError,
          search,
          page,
          selectValue || null,
        );
        setData(data);
        if (data?.data !== undefined) {
          setCustomers(data.data);
        }
      } else {
        const data: CustomerPaginationResponsProps | null = await getCustomers(
          setError,
          search,
          page,
        );
        setData(data);
        if (data?.data !== undefined) {
          setCustomers(data.data);
        }
      }
    };
    getData();
  }, [page, search, selectValue]);

  return (
    <WindowBox
    /*   footer={
        <PaginationComponent setPage={setPage} totalPage={data?.total || 10} />
      } */
    >
      {operator && (
        <Header title={REGISTRY_PAGE.HEADER.title}>
          <div className="header flex items-center gap-[10px]  ">
            <Input
              className="rounded-[0px] py-[4px] border-[1px] border-gray_10 font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
              id={REGISTRY_PAGE.HEADER.search_input.id}
              name={REGISTRY_PAGE.HEADER.search_input.name}
              type={REGISTRY_PAGE.HEADER.search_input.type}
              placeholder={REGISTRY_PAGE.HEADER.search_input.placeholder}
              onChange={handleChange}
              required={true}
              prefix={<SearchOutlined className="!mr-[10px]" color="#0B0B0B" />}
            />
            <CustomButton
              background="#271485"
              textColor="#F7F8FB"
              onCLick={() => {
                router.push('/registry/new');
              }}
              textButton={REGISTRY_PAGE.HEADER.button}
            />
          </div>
        </Header>
      )}
      {admin && (
        <Header
          hasThreeChildren={true}
          title={REGISTRY_PAGE.HEADER.title}
          children2={
            <div className="flex gap-[10px]">
              <Input
                className="rounded-[0px] py-[4px] border-[1px] border-gray_10 font-inter font-normal text-[16px] leading-[24px] tracking-[0px] w-[360px]"
                id={REGISTRY_PAGE.HEADER.search_input.id}
                name={REGISTRY_PAGE.HEADER.search_input.name}
                type={REGISTRY_PAGE.HEADER.search_input.type}
                placeholder={REGISTRY_PAGE.HEADER.search_input.placeholder}
                onChange={handleChange}
                required={true}
                prefix={
                  <SearchOutlined className="!mr-[10px]" color="#0B0B0B" />
                }
              />
              <Select
                dropdownStyle={{ borderRadius: '0px' }}
                className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
                placeholder={REGISTRY_PAGE.HEADER.select_input.label}
                style={{ width: '260px' }}
                onChange={(value) => {
                  setSelectValue(value);
                }}
                options={municipalities}
                aria-required
              />
              <CustomButton
                background="#271485"
                textColor="#F7F8FB"
                onCLick={() => {
                  router.push('/registry/new');
                }}
                textButton={REGISTRY_PAGE.HEADER.button}
              />
            </div>
          }
        />
      )}
      <Content>
        <table className="w-full table-fixed mt-[10px]">
          <TableHead headerColumn={tableHeadRegistry} />
          <tbody>
            {customers &&
              customers.map((item, i) => (
                <TabContentBody
                  id={item.id}
                  key={i}
                  type="6"
                  firstname={item.firstname}
                  lastname={item.lastname}
                  cf_code={item.cf_code}
                  status={item.status}
                  municipalityName={item.municipality?.name ?? undefined}
                />
              ))}
          </tbody>
        </table>
      </Content>
    </WindowBox>
  );
}

export default RegistryPage;
