'use client';
import Header from '@/components/logged/Header';
import WindowBox from '@/components/logged/WindowBox';
import { Input, Modal } from 'antd';
import React, { useEffect, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import Content from '@/components/logged/Content';
import Heading from '@/components/logged/Heading';
import TableHead from '@/components/logged/TableHead';
import { tableHeadServices } from '@/constants/services-page/tableHeadServices';
import { getServices } from '@/helpers/services';
import TabContentBody from '@/components/logged/users/TabContentBody';
import { ServicesCategoriesProps } from '@/types/logged/services-page/ServicesCategoriesProps';
import ErrorMessageBox from '@/components/ErrorMessageBox';
import { SERVICE_PAGE } from '@/constants/services-page/service-page';
import CustomButton from '@/components/logged/CustomButton';
import ModalNewService from '@/components/logged/services-page/ModalNewService';

function ServicePage() {
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [services, setServices] = useState<ServicesCategoriesProps[] | null>(
    null,
  );
  const [search, setSearch] = useState('');
  const [serviceId, setServiceId] = useState<number | null>(null);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearch(value);
  };

  useEffect(() => {
    const getData = async () => {
      const services = await getServices(setError, search);
      setServices(services);
    };
    getData();
  }, [search, isModalOpen]);

  return (
    <>
      <WindowBox>
        <Header title={SERVICE_PAGE.HEADER.title}>
          <div className="header flex items-center gap-[10px]">
            <Input
              className="rounded-[0px] py-[4px] border-[1px] border-gray_10 font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
              id={SERVICE_PAGE.HEADER.search_input.id}
              name={SERVICE_PAGE.HEADER.search_input.name}
              type={SERVICE_PAGE.HEADER.search_input.type}
              placeholder={SERVICE_PAGE.HEADER.search_input.placeholder}
              onChange={handleChange}
              required={true}
              prefix={<SearchOutlined className="!mr-[10px]" color="#0B0B0B" />}
            />
            <CustomButton
              background="#271485"
              textColor="#F7F8FB"
              onCLick={() => {
                setIsModalOpen(!isModalOpen);
                setServiceId(null);
              }}
              textButton={SERVICE_PAGE.HEADER.button}
            />
          </div>
        </Header>
        <Content flexCol="flex-col">
          <Modal title={SERVICE_PAGE.MODAL.title} open={isModalOpen}>
            {isModalOpen && (
              <ModalNewService
                id={serviceId ?? undefined}
                isOpen={() => setIsModalOpen(!isModalOpen)}
              />
            )}
          </Modal>
          {error ? error : <ErrorMessageBox text={error} />}
          {services &&
            services.map((item, i) => (
              <div key={i}>
                <Heading
                  type={'h2'}
                  label={item.cat_id === 1 ? 'A' : 'B'}
                  title={
                    item.cat_id === 1
                      ? SERVICE_PAGE.CONTENT.cat_name_A
                      : SERVICE_PAGE.CONTENT.cat_name_B
                  }
                />
                <table className="w-full table-fixed  mt-[10px]">
                  <TableHead headerColumn={tableHeadServices} />
                  <tbody>
                    {item.services.length !== 0 &&
                      item.services.map((service, index) => {
                        return (
                          <TabContentBody
                            key={index}
                            type="8"
                            id={service.id}
                            serviceCode={service.code}
                            serviceDescr={service.descr}
                            status={service.status}
                            setServiceId={setServiceId}
                            setIsModalOpen={() => {
                              setIsModalOpen(!isModalOpen);
                            }}
                          />
                        );
                      })}
                  </tbody>
                </table>
              </div>
            ))}
        </Content>
      </WindowBox>
    </>
  );
}

export default ServicePage;
