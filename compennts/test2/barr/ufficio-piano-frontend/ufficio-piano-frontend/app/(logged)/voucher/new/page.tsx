'use client';
import {
  UseFetchBeneficiariesVouchers,
  UseFetchBeneficiaryVouchers,
  UseFetchVoucherCompany,
  UsePostVoucher,
} from '@/helpers/voucher';
import { useEffect, useState } from 'react';
import { BeneficiaryProps } from '@/types/logged/projects/formAddBeneficiaryProps';
import WindowBox from '@/components/logged/WindowBox';
import CustomButton from '@/components/logged/CustomButton';
import Header from '@/components/logged/Header';
import { NEW_VOUCHER } from '@/constants/voucher/newVoucher';
import Content from '@/components/logged/Content';
import HeaderLineSection from '@/components/logged/projects/HeaderLineSection';
import FormRow from '@/components/logged/projects/FormRow';
import FormInputBox from '@/components/logged/FormInputBox';
import { Select, Tabs } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import TabNewVoucher from '@/components/logged/voucher/TabNewVoucher';
import TabNewVoucherContent from '@/components/logged/voucher/TabNewVoucherContent';
import ServiceDynamicSectionVoucher from '@/components/logged/voucher/ServiceDynamicSectionVoucher';
import CustomButtonText from '@/components/logged/CustomButtonText';
import { PlusOutlined } from '@ant-design/icons';
import { useToast } from '@/context/ToastProvider';
import NewVoucherCard from '@/components/logged/voucher/NewVoucherCard';
import { UseFetchProject, UseFetchProjectsList } from '@/helpers/projects';
import { generateProjectsSelect } from '@/helpers/function/generateProjectsSelect';
import { NewVoucherProps } from '@/types/logged/vouchers/newVoucher';
import { generateCompanySelect } from '@/helpers/function/generateCompanySelect';
import { useRouter } from 'next/navigation';

function NewVoucherPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [error, setError] = useState<any>({});
  const { data: allProjects } = UseFetchProjectsList();
  const { data: companyList } = UseFetchVoucherCompany();
  const {
    postVoucher,
    isSuccess: postSuccess,
    isError: postError,
  } = UsePostVoucher({ setErrorMessage: setError });

  const [beneficiary, setBeneficiary] = useState<BeneficiaryProps | null>(null);

  const [project_id, setProject_id] = useState<number | null>(null);

  const {
    data: beneficiaries,
    isFetching,
    refetch,
  } = UseFetchBeneficiariesVouchers({ projectId: project_id ?? undefined });

  const {
    data: services,
    isLoading: loadingServices,
    isFetching: fetchingServices,
    refetch: refetchServices,
  } = UseFetchBeneficiaryVouchers(
    beneficiary?.project_customer_id ?? 0,
    Boolean(beneficiary?.project_customer_id),
  );

  const [serviceDynamicSections, setServiceDynamicSections] = useState<
    number[]
  >([0]);
  const [isActive, setIsActive] = useState({
    tab1: true,
    tab2: false,
  });
  const [newVoucherForm, setNewVoucherForm] = useState<NewVoucherProps>({
    project_customer_id: undefined,
    id_user: undefined,
    cig: '',
    grant_det: '',
    issue_date_from: '',
    issue_date_to: '',
    grant_amount: '',
    services: [],
    is_flat_rate: 0,
  });

  const [search, setSearch] = useState('');

  const [activeKey, setActiveKey] = useState('1');

  const [formServices, setFormServices] = useState<Record<number, any>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError({});
    setNewVoucherForm({
      ...newVoucherForm,
      project_customer_id: Number(newVoucherForm.project_customer_id),
      id_user: newVoucherForm.id_user,
      is_flat_rate: newVoucherForm.is_flat_rate,
      issue_date_from: newVoucherForm.issue_date_from,
      issue_date_to: newVoucherForm.issue_date_to,
      grant_det: newVoucherForm.grant_det,
      cig: newVoucherForm.cig,
      services: newVoucherForm.services.map((item) => ({
        project_customer_service_id: item.project_customer_service_id,
        service_name: item.service_name,
        hours: item.hours,
        hour_cost: item.hour_cost,
      })),
    });
    try {
      const response = await postVoucher(newVoucherForm);

      if (response.status === 200) {
        showToast('success', response.data.response);
        router.push('/voucher');
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onChange = (value: number, option: any) => {
    setBeneficiary({
      project_customer_id: value,
      name: option.label,
    });
    setNewVoucherForm({
      ...newVoucherForm,
      project_customer_id: value,
    });
  };

  const onProjecyChange = (value: number) => {
    setProject_id(value);
  };

  const onSearch = (value: string) => {
    setSearch(value);
  };

  const onTabChange = (key: string) => {
    setError({});
    setActiveKey(key);
    setIsActive({
      tab1: key === '1',
      tab2: key === '2',
    });
    if (key === '1') {
      setNewVoucherForm({ ...newVoucherForm, is_flat_rate: 0 });
    } else {
      setNewVoucherForm({ ...newVoucherForm, is_flat_rate: 1 });
    }
  };
  useEffect(() => {
    const services = Object.values(formServices);
    setNewVoucherForm((prev) => ({
      ...prev,
      services,
    }));
  }, [formServices]);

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
      <Header title={NEW_VOUCHER.HEADER.title}>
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
                prefix={<SearchOutlined color="#0B0B0B" />}
                showSearch
                placeholder={
                  NEW_VOUCHER.FORM.FIRST_SECTION.search_project_placeholder
                }
                onChange={onProjecyChange}
                onSearch={onSearch}
                filterOption={false}
                options={generateProjectsSelect(allProjects || [])}
              />
            </FormInputBox>
            <FormInputBox
              width="w-full"
              title={NEW_VOUCHER.FORM.FIRST_SECTION.search_beneficiary_label}
              errorMessage={
                error.project_customer_id?.project_customer_id ?? ''
              }
            >
              <Select
                prefix={<SearchOutlined color="#0B0B0B" />}
                showSearch
                placeholder={
                  NEW_VOUCHER.FORM.FIRST_SECTION.search_beneficiary_placeholder
                }
                optionFilterProp="label"
                onChange={onChange}
                onSearch={onSearch}
                filterOption={false}
                options={beneficiaries
                  ?.map((item) => ({
                    value: String(item.project_customer_id),
                    label: item.name,
                  }))
                  .filter((el) =>
                    el.label.toLowerCase().includes(search.toLowerCase()),
                  )}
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
                    setNewVoucherContentForm={setNewVoucherForm}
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
                    setNewVoucherContentForm={setNewVoucherForm}
                    isForfait={true}
                    error={error && error}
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
          beneficiaryName={beneficiary?.name}
          totalVoucherAmount={services?.services.reduce(
            (acc: number, curr: any) => acc + (curr.total || 0),
            0,
          )}
          serviceArray={newVoucherForm.services}
        />
      </Content>
    </WindowBox>
  );
}

export default NewVoucherPage;
