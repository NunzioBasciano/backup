'use client';
import CustomButton from '@/components/logged/CustomButton';
import Header from '@/components/logged/Header';
import WindowBox from '@/components/logged/WindowBox';
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  UseFetchBeneficiaryVouchers,
  UseFetchVoucher,
  UseFetchVoucherCompany,
  UsePatchVoucher,
} from '@/helpers/voucher';
import Content from '@/components/logged/Content';
import HeaderLineSection from '@/components/logged/projects/HeaderLineSection';
import { NEW_VOUCHER } from '@/constants/voucher/newVoucher';
import FormRow from '@/components/logged/projects/FormRow';
import FormInputBox from '@/components/logged/FormInputBox';
import { Select, Tabs } from 'antd';
import TabNewVoucher from '@/components/logged/voucher/TabNewVoucher';
import TabNewVoucherContent from '@/components/logged/voucher/TabNewVoucherContent';
import { generateCompanySelect } from '@/helpers/function/generateCompanySelect';
import { useToast } from '@/context/ToastProvider';
import NewVoucherCard from '@/components/logged/voucher/NewVoucherCard';
import ServiceDynamicSectionVoucher from '@/components/logged/voucher/ServiceDynamicSectionVoucher';
import { generateObjectFromArray } from '@/helpers/function/generateObjectFromArray';
import CustomButtonText from '@/components/logged/CustomButtonText';
import { PlusOutlined } from '@ant-design/icons';

export interface EditVoucherProps {
  id_user: number;
  is_flat_rate: 0 | 1;
  cig: string;
  grant_det: string;
  issue_date_from: string;
  issue_date_to: string;
  grant_amount: number;
  services: ServiceEditVoucherProps[];
}
export interface ServiceEditVoucherProps {
  project_customer_service_id: number;
  service_name: string;
  hours: number;
  hour_cost: number;
}
function VoucherEditPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const param = useParams();
  const voucherId = Number(param.id);
  const { data: companyList } = UseFetchVoucherCompany();
  const { data: voucher, isFetching, refetch } = UseFetchVoucher(voucherId);
  const [copy, setCopy] = useState<EditVoucherProps | null>(null);
  const [finalForm, setFinalForm] = useState<EditVoucherProps>({
    id_user: 0,
    is_flat_rate: 0,
    cig: '',
    grant_det: '',
    issue_date_from: '',
    issue_date_to: '',
    grant_amount: 0,
    services: [],
  });

  const [error, setError] = useState<any>({});
  const { patchVoucher, isSuccess, isError } = UsePatchVoucher({
    setErrorMessage: setError,
    id: voucherId,
  });
  const [activeKey, setActiveKey] = useState('1');
  const [isActive, setIsActive] = useState({
    tab1: true,
    tab2: false,
  });
  const [serviceDynamicSections, setServiceDynamicSections] = useState<
    number[]
  >([0]);

  const {
    data: services,
    isLoading: loadingServices,
    isFetching: fetchingServices,
    refetch: refetchServices,
  } = UseFetchBeneficiaryVouchers(
    voucher?.beneficiary.project_customer_id ?? 0,
    Boolean(voucher?.beneficiary.project_customer_id),
  );

  const [formServices, setFormServices] = useState<Record<number, any>>({});
  const onTabChange = (key: string) => {
    setError({});
    setActiveKey(key);
    setIsActive({
      tab1: key === '1',
      tab2: key === '2',
    });
    if (key === '1') {
      setFinalForm({ ...finalForm, is_flat_rate: 0 });
    } else {
      setFinalForm({ ...finalForm, is_flat_rate: 1 });
    }
  };
  useEffect(() => {
    if (voucher) {
      setCopy({
        /*   project_customer_id: voucher.beneficiary.project_customer_id, */
        id_user: voucher.company.id || 0,
        is_flat_rate: voucher.is_flat_rate ? 1 : 0,
        cig: voucher.cig,
        grant_det: voucher.grant_det,
        issue_date_from: voucher.issue_date_from,
        issue_date_to: voucher.issue_date_to,
        grant_amount: voucher.grant_amount,
        services: voucher.services.map((item) => ({
          project_customer_service_id: item.id,
          service_name: item.service_name,
          hours: item.hours,
          hour_cost: item.total / item.hours,
        })),
      });
    }
  }, [voucher]);

  useEffect(() => {
    setActiveKey(copy?.is_flat_rate === 0 ? '1' : '2');
    if (copy) {
      setFinalForm(copy);
    }
    if (copy?.services) {
      setServiceDynamicSections(copy?.services.map((item, i) => i));
    }
    if (copy?.services) {
      setFormServices(generateObjectFromArray(copy?.services));
    }
  }, [copy]);

  useEffect(() => {
    /*     console.log('finalForm', finalForm);
    console.log('copy', copy); */
    console.log('copy', copy);
  }, [finalForm, copy]);

  useEffect(() => {
    console.log('formServices', formServices);
  }, [formServices]);

  useEffect(() => {
    if (activeKey === '1') {
      setIsActive({
        tab1: true,
        tab2: false,
      });
    } else {
      setIsActive({
        tab1: false,
        tab2: true,
      });
    }
  }, [activeKey]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      /* if (copy) {
        const response = await patchVoucher(copy);
        if (response.status === 200) {
          showToast('success', response.data.response);
        }
      } */
      if (finalForm) {
        console.log(finalForm);
        const response = await patchVoucher(finalForm);
        if (response.status === 200) {
          showToast('success', response.data.response);
          router.push('/voucher');
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  const removeAction = (indexToRemove: number) => {
    setServiceDynamicSections((prev) =>
      prev.filter((_, i) => i !== indexToRemove),
    );
    setFormServices((prev) => {
      const updated = { ...prev };
      delete updated[indexToRemove];
      return updated;
    });
  };

  useEffect(() => {
    const services = Object.values(formServices);
    setFinalForm((prev) => ({
      ...prev,
      services,
    }));
  }, [formServices]);

  return (
    <WindowBox
      isEnd={true}
      footer={
        <form onSubmit={handleSubmit}>
          <CustomButton
            background="#271485"
            textColor="#F7F8FB"
            textButton="Salva"
            htmlType="submit"
            isBlock={false}
          />
        </form>
      }
    >
      <Header title="Modifica Voucher">
        <div className="header flex items-center gap-[10px]"></div>
      </Header>
      <Content sideCard={true}>
        <form className="w-full" onSubmit={handleSubmit} action="">
          <HeaderLineSection title={NEW_VOUCHER.FORM.FIRST_SECTION.title} />
          <FormRow marginBottom="mb-[20px]">
            <FormInputBox
              width="w-full"
              title={NEW_VOUCHER.FORM.FIRST_SECTION.search_project_label}
            >
              <Select
                open={false}
                placeholder={voucher?.project.name}
                defaultValue={voucher?.project.name}
                options={[
                  { value: voucher?.project.id, label: voucher?.project.name },
                ]}
                suffixIcon={null}
              />
            </FormInputBox>
            <FormInputBox
              width="w-full"
              title={NEW_VOUCHER.FORM.FIRST_SECTION.search_beneficiary_label}
            >
              <Select
                open={false}
                placeholder={
                  (voucher &&
                    voucher?.beneficiary.firstname +
                      ' ' +
                      voucher?.beneficiary.lastname) ||
                  ''
                }
                options={[
                  {
                    value: voucher?.beneficiary.customer_id,
                    label:
                      voucher?.beneficiary.firstname +
                      ' ' +
                      voucher?.beneficiary.lastname,
                  },
                ]}
                suffixIcon={null}
              />
            </FormInputBox>
          </FormRow>
          <Tabs
            id="voucher"
            onChange={onTabChange}
            activeKey={activeKey}
            defaultActiveKey="1"
            items={[
              {
                label: (
                  <TabNewVoucher
                    title={NEW_VOUCHER.FORM.TAB_SECTION.voucher_hour}
                    isActive={isActive.tab1}
                  />
                ),
                key: '1',
                children: (
                  <TabNewVoucherContent
                    initialValue={{
                      cig: finalForm.cig || '',
                      grantDet: finalForm.grant_det,
                      issueDateFrom: finalForm.issue_date_from,
                      issueDateTo: finalForm.issue_date_to,
                      idUser: finalForm.id_user,
                      grantAmount: finalForm.grant_amount,
                    }}
                    setEditVoucherContentForm={setFinalForm}
                    isForfait={false}
                    error={error && error}
                    companySelect={
                      companyList ? generateCompanySelect(companyList) : []
                    }
                  />
                ),
              },
              {
                label: (
                  <TabNewVoucher
                    title={NEW_VOUCHER.FORM.TAB_SECTION.voucher_forfait}
                    isActive={isActive.tab2}
                  />
                ),
                key: '2',
                children: (
                  <TabNewVoucherContent
                    setEditVoucherContentForm={setFinalForm}
                    isForfait={true}
                    error={error && error}
                    initialValue={{
                      cig: finalForm.cig || '',
                      grantDet: finalForm.grant_det,
                      issueDateFrom: finalForm.issue_date_from,
                      issueDateTo: finalForm.issue_date_to,
                      idUser: finalForm.id_user,
                      grantAmount: finalForm.grant_amount,
                    }}
                    companySelect={
                      companyList ? generateCompanySelect(companyList) : []
                    }
                  />
                ),
              },
            ]}
          />
          {isActive.tab1 && <HeaderLineSection title="Servizi" />}
          {isActive.tab1 &&
            serviceDynamicSections.map((sectionId) => (
              <div key={sectionId} className="flex relative">
                <div className="w-full">
                  <ServiceDynamicSectionVoucher
                    key={sectionId}
                    index={sectionId}
                    services={services?.services ? services?.services : []}
                    setService={setFormServices}
                    onRemove={() => removeAction(sectionId)}
                    object={formServices[sectionId]}
                  />
                </div>
              </div>
            ))}
          {isActive.tab1 && (
            <div className="flex justify-start">
              <FormRow>
                <CustomButtonText
                  onCLick={() =>
                    setServiceDynamicSections([
                      ...serviceDynamicSections,
                      serviceDynamicSections.length,
                    ])
                  }
                  textButton="Aggiungi sezione"
                >
                  <PlusOutlined
                    style={{ color: '#271485' }}
                    width={18}
                    height={18}
                  />
                </CustomButtonText>
              </FormRow>
            </div>
          )}
        </form>
        <NewVoucherCard
          beneficiaryName={
            voucher &&
            voucher?.beneficiary.firstname + ' ' + voucher?.beneficiary.lastname
          }
          totalVoucherAmount={services?.services.reduce(
            (acc: number, curr: any) => acc + (curr.total || 0),
            0,
          )}
          serviceArray={finalForm?.services}
        />
      </Content>
    </WindowBox>
  );
}

export default VoucherEditPage;
