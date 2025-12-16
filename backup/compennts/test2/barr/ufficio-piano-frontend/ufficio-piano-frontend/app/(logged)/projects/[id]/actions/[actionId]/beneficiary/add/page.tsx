'use client';
import Header from '@/components/logged/Header';
import WindowBox from '@/components/logged/WindowBox';
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { ProjectActionProps } from '@/types/logged/projects/ProjectActionProps';
import { getProjectActions, postCustomerProject } from '@/helpers/projects';
import Content from '@/components/logged/Content';
import HeaderLineSection from '@/components/logged/projects/HeaderLineSection';
import { Select, Tabs } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { ADD_BENEFICIARY_PAGE } from '@/constants/projects/addBeneficiaryPage';
import { getCustomers } from '@/helpers/customers';
import FormInputBox from '@/components/logged/FormInputBox';
import NewBeneficiaryCard from '@/components/logged/projects/NewBeneficiaryCard';
import TabBeneficiary from '@/components/logged/projects/TabBeneficiary';
import FormRow from '@/components/logged/projects/FormRow';
import CustomButton from '@/components/logged/CustomButton';
import { CustomerPaginationResponsProps } from '@/types/logged/registry/CustomerPaginationResponse';
import { CustomersProps } from '@/types/logged/registry/CustomersProps';
import {
  BeneficiaryProps,
  FormAddBeneficiaryProps,
} from '@/types/logged/projects/formAddBeneficiaryProps';
import { getServices } from '@/helpers/services';
import CustomButtonText from '@/components/logged/CustomButtonText';
import { PlusOutlined } from '@ant-design/icons';
import ServiceDynamicSection from '@/components/logged/projects/ServiceDynamicSection';
import { ServiceFormDataProps } from '@/types/logged/projects/serviceFormDataProps';
import { useToast } from '@/context/ToastProvider';
import { optSelectGenerator } from '@/helpers/function/optSelectGenerator';
import { getProfessional } from '@/helpers/professional';
import { SelectProps } from '@/types/logged/selectProps';

function AddBeneficiaryPage() {
  const { showToast } = useToast();
  const param = useParams();
  const id = Number(param.id);
  const actionId = Number(param.actionId);
  const [action, setAction] = useState<ProjectActionProps | null>(null);
  const [beneficiaries, setBeneficiaries] = useState<CustomersProps[] | null>(
    null,
  );
  const [beneficiary, setBeneficiary] = useState<BeneficiaryProps | null>(null);
  const [search, setSearch] = useState('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [activeKey, setActiveKey] = useState('1');
  const [isActive, setIsActive] = useState({
    tab1: true,
    tab2: false,
  });
  const [formAddBeneficiary, setFormAddBeneficiary] =
    useState<FormAddBeneficiaryProps>({
      id_project: id,
      id_project_action: actionId,
      tutor: '',
      services: [
        {
          professional_id: 0,
          id_service: 0,
          hours: 0,
          hour_cost: 0,
        },
      ],
    });
  const [servicesArray, setServicesArray] = useState<any[]>([]);

  const [serviceDynamicSections, setServiceDynamicSections] = useState<
    number[]
  >([0]);

  const [formServices, setFormServices] = useState<
    Record<number, ServiceFormDataProps>
  >({});

  const [professionalFigures, setProfessionalFigures] = useState<SelectProps[]>(
    [],
  );

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormAddBeneficiary({
      ...formAddBeneficiary,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const response = await postCustomerProject(
        Number(beneficiary?.project_customer_id),
        formAddBeneficiary,
        setErrorMessage,
      );
      if (response?.status === 200) {
        showToast('success', response.data.response);
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.log(error);
        showToast(
          'error',
          (error as any)?.response?.data?.response || 'An error occurred',
        );
      } else {
        showToast('error', 'An unknown error occurred');
      }
    }
  };

  const onChange = (value: number, option: any) => {
    setBeneficiary({
      project_customer_id: value,
      /*       value: value, */
      name: option.label,
    });
  };

  const onSearch = (value: string) => {
    setSearch(value);
  };

  const onTabChange = (key: string) => {
    setActiveKey(key);
    setIsActive({
      tab1: key === '1',
      tab2: key === '2',
    });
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
    const getData = async () => {
      const actions: ProjectActionProps | null = await getProjectActions(
        id,
        actionId,
      );
      setAction(actions);
      const services = await getServices(setErrorMessage);

      if (services) {
        const servicesFormatted = optSelectGenerator(services);
        setServicesArray(servicesFormatted);
      }
      const professional = await getProfessional();
      const ProfessionalFiguresSelect = professional?.map((item) => ({
        value: item.id,
        label: item.descr,
      }));
      if (ProfessionalFiguresSelect) {
        setProfessionalFigures(ProfessionalFiguresSelect);
      }
    };
    getData();
  }, [id, actionId]);

  useEffect(() => {
    const getData = async () => {
      const data: CustomerPaginationResponsProps | null = await getCustomers(
        setErrorMessage,
        search,
      );

      if (data && data.data) {
        setBeneficiaries(data.data);
      } else {
        setBeneficiaries(null);
      }
    };
    getData();
  }, [search]);

  useEffect(() => {
    const services = Object.values(formServices);
    const payload: FormAddBeneficiaryProps = {
      ...formAddBeneficiary,
      services,
    };
    setFormAddBeneficiary(payload);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formServices]);

  return (
    <WindowBox
      isEnd={true}
      footer={
        <form onSubmit={handleSubmit}>
          <CustomButton
            background="#271485"
            textColor="#F7F8FB"
            textButton="Salva progetto"
            htmlType="submit"
            isBlock={false}
          />
        </form>
      }
    >
      <Header
        title={ADD_BENEFICIARY_PAGE.HEADER.title + action?.action.name || ''}
      />
      <Content gap="gap-[45px]">
        <div className="w-full">
          <HeaderLineSection
            title={ADD_BENEFICIARY_PAGE.FORM.beneficiary_type}
            marginBottom="mb-[20px]"
          />
          <FormInputBox
            width="w-full"
            title={ADD_BENEFICIARY_PAGE.FORM.search_label}
          >
            <Select
              prefix={<SearchOutlined color="#0B0B0B" />}
              showSearch
              placeholder={ADD_BENEFICIARY_PAGE.FORM.search_placeholder}
              optionFilterProp="label"
              onChange={onChange}
              onSearch={onSearch}
              filterOption={false}
              options={beneficiaries
                ?.map((item) => ({
                  value: String(item.id),
                  label: item.firstname + ' ' + item.lastname,
                }))
                .filter((el) =>
                  el.label.toLowerCase().includes(search.toLowerCase()),
                )}
            />
          </FormInputBox>
          <form onSubmit={handleSubmit} className="mt-[20px]">
            <Tabs
              id="beneficiary"
              className="tabs-2"
              onChange={onTabChange}
              activeKey={activeKey}
              defaultActiveKey="1"
              items={[
                {
                  label: (
                    <TabBeneficiary
                      title={ADD_BENEFICIARY_PAGE.FORM.tab_1}
                      isActive={isActive.tab1}
                    />
                  ),
                  key: '1',
                  children: null,
                },
                {
                  label: (
                    <TabBeneficiary
                      title={ADD_BENEFICIARY_PAGE.FORM.tab_2}
                      isActive={isActive.tab2}
                    />
                  ),
                  key: '2',
                  children: (
                    <FormRow>
                      <FormInputBox
                        width="w-full"
                        onChange={handleChange}
                        title={ADD_BENEFICIARY_PAGE.FORM.tutor_label}
                        name={ADD_BENEFICIARY_PAGE.FORM.tutor_data}
                        placeHolder={
                          ADD_BENEFICIARY_PAGE.FORM.tutor_placeholder
                        }
                      />
                    </FormRow>
                  ),
                },
              ]}
            />
            <HeaderLineSection
              title={ADD_BENEFICIARY_PAGE.FORM.Individualized_plan}
              marginBottom="mb-[20px]"
            />

            {serviceDynamicSections.map((_, sectionId) => (
              <div key={sectionId} className="flex relative">
                <div className="w-full">
                  <ServiceDynamicSection
                    index={sectionId}
                    professionalFigures={professionalFigures}
                    services={servicesArray}
                    setService={setFormServices}
                    onRemove={() => removeAction(sectionId)}
                  />
                </div>
              </div>
            ))}

            <div className="flex justify-end">
              <FormRow>
                <CustomButtonText
                  onCLick={() =>
                    setServiceDynamicSections([
                      ...serviceDynamicSections,
                      serviceDynamicSections.length,
                    ])
                  }
                  textButton={ADD_BENEFICIARY_PAGE.FORM.add_new_section}
                >
                  <PlusOutlined
                    style={{ color: '#271485' }}
                    width={18}
                    height={18}
                  />
                </CustomButtonText>
              </FormRow>
            </div>
          </form>
        </div>

        <NewBeneficiaryCard
          projectName={action?.project.name || ''}
          beneficiaryName={beneficiary?.name || ''}
          serviceArray={formAddBeneficiary.services}
        />
      </Content>
    </WindowBox>
  );
}

export default AddBeneficiaryPage;
