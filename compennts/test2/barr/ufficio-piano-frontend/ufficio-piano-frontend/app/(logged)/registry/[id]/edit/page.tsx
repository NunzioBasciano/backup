'use client';
import Content from '@/components/logged/Content';
import FormInputBox from '@/components/logged/FormInputBox';
import Header from '@/components/logged/Header';
import FormRow from '@/components/logged/projects/FormRow';
import HeaderLineSection from '@/components/logged/projects/HeaderLineSection';
import WindowBox from '@/components/logged/WindowBox';
import { getCustomer, patchCustomer } from '@/helpers/customers';
import { CustomersProps } from '@/types/logged/registry/CustomersProps';
import { useParams, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { Cascader, DatePicker, Input, Select } from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { sex } from '@/constants/registry/sex';
import { municipalities } from '@/constants/registry/mnunicipalities';
import { recipients } from '@/constants/registry/recipients';
import { empStatuses } from '@/constants/registry/empStatuses';
import CustomButton from '@/components/logged/CustomButton';
import { getToday } from '@/helpers/function/getToday';
import { qualifications } from '@/constants/registry/qualifications';
import { ages } from '@/constants/registry/ages';
import { REGISTRY_FORM } from '@/constants/registry/registryForm';
import { getCurrentYear, incomeyears } from '@/constants/registry/incomeYears';
import { toEuroString } from '@/helpers';
import { useToast } from '@/context/ToastProvider';
import EuroSymbolImage from '@/public/euro_symbol.svg';

const dateFormat = 'YYYY-MM-DD';
dayjs.extend(customParseFormat);

function RegistryDetailPage() {
  const { showToast } = useToast();
  const router = useRouter();
  const param = useParams();
  const id = Number(param.id);
  const [form, setForm] = useState<CustomersProps>({
    firstname: '',
    lastname: '',
    sex: 'M',
    birth_place: '',
    birth_date: '',
    address: '',
    cf_code: '',
    doc_type: 'Carta di identità',
    doc_no: '',
    recipient_id: 1,
    emp_status_id: 1,
    age_id: 1,
    qualification_id: 1,
    income: 0,
    income_year: 2025,
    tutor: '',
    court: '',
    tutor_doc_no: '',
    phone: '',
    email: '',
    municipality_id: 1,
  });
  const [error, setError] = useState(
    '' /* {
    firstname: '',
    lastname: '',
    cf_code: '',
    birth_place: '',
    birth_date: '',
    sex: '',
    address: '',
    municipality: '',
    doc_type: '',
    doc_no: '',
    recipient: '',
    emp_status: '',
    age_id: '1',
    age: '',
    qualification: '',
    income: '',
    court: '',
    id_tutor: '',
    phone: '',
    tutor_address: '',
    email: '',
  } */,
  );
  useEffect(() => {
    const getData = async () => {
      const customer: CustomersProps | null = await getCustomer(id);
      if (customer) {
        setForm(customer);
      }
    };
    getData();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setForm(form);
    const response = await patchCustomer(id, form, setError);
    if (response?.status === 200) {
      showToast('success', response.data.response);
      router.push('/registry');
    }
  };
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };
  return (
    <WindowBox>
      <Header title={REGISTRY_FORM.HEADER.update_title}>
        <div className="header flex items-center gap-[10px]"></div>
      </Header>
      <Content>
        <form className="w-full" onSubmit={handleSubmit} action="">
          <HeaderLineSection title={REGISTRY_FORM.FORM.information} />
          {/* Prima riga */}
          <FormRow>
            <FormInputBox
              dataValue={form.firstname}
              onChange={handleChange}
              title={REGISTRY_FORM.FORM.FIRSTNAME.firstname_label}
              name={REGISTRY_FORM.FORM.FIRSTNAME.firstname_data}
              placeHolder={REGISTRY_FORM.FORM.FIRSTNAME.firstname_placeholder}
            />
            <FormInputBox
              dataValue={form.lastname}
              onChange={handleChange}
              title={REGISTRY_FORM.FORM.LASTNAME.lastname_label}
              name={REGISTRY_FORM.FORM.LASTNAME.lastname_data}
              placeHolder={REGISTRY_FORM.FORM.LASTNAME.lastname_placeholder}
            />
            <FormInputBox
              dataValue={form.cf_code}
              onChange={handleChange}
              title={REGISTRY_FORM.FORM.COF_CODE.cf_code_label}
              name={REGISTRY_FORM.FORM.COF_CODE.cf_code_data}
              placeHolder={REGISTRY_FORM.FORM.COF_CODE.cf_code_placeholder}
            />
          </FormRow>
          <FormRow>
            <FormInputBox
              dataValue={form.birth_place}
              onChange={handleChange}
              title={REGISTRY_FORM.FORM.BIRTH_PLACE.birth_place_label}
              name={REGISTRY_FORM.FORM.BIRTH_PLACE.birth_place_data}
              placeHolder={
                REGISTRY_FORM.FORM.BIRTH_PLACE.birth_place_placeholder
              }
            />
            <FormInputBox
              title={REGISTRY_FORM.FORM.BIRTH_DATE.birth_date_label}
            >
              <DatePicker
                value={
                  form.birth_date ? dayjs(form.birth_date, 'YYYY-MM-DD') : null
                }
                onChange={(value, dateString) => {
                  setForm({
                    ...form,
                    birth_date: Array.isArray(dateString)
                      ? dateString[0]
                      : dateString,
                  });
                }}
                placeholder={
                  REGISTRY_FORM.FORM.BIRTH_DATE.birth_date_placeholder
                }
                className="w-full rounded-[0px] py-[4px] border-[1px] border-gray_10 font-inter font-normal  !leading-[24px] tracking-[0px]"
                height={20}
                minDate={dayjs('1900-01-01', dateFormat)}
                maxDate={dayjs(getToday(), dateFormat)}
              />
            </FormInputBox>
            <FormInputBox title={REGISTRY_FORM.FORM.SEX.sex_label}>
              <Select
                value={form.sex}
                defaultValue="M"
                dropdownStyle={{ borderRadius: '0px' }}
                className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
                style={{ width: '100%' }}
                placeholder={REGISTRY_FORM.FORM.SEX.sex_placeholder}
                onChange={(value) => {
                  setForm({ ...form, sex: value });
                }}
                options={sex}
                aria-required
              />
            </FormInputBox>
          </FormRow>
          <FormRow>
            <FormInputBox
              dataValue={form.address}
              onChange={handleChange}
              title={REGISTRY_FORM.FORM.ADDRESS.address_label}
              name={REGISTRY_FORM.FORM.ADDRESS.address_data}
              placeHolder={REGISTRY_FORM.FORM.ADDRESS.address_placeholder}
            />
            <FormInputBox
              title={REGISTRY_FORM.FORM.MUNICIPALITY.municipality_label}
            >
              <Select
                value={form.municipality?.id}
                dropdownStyle={{ borderRadius: '0px' }}
                className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
                defaultValue={1}
                style={{ width: '100%' }}
                onChange={(value) => {
                  setForm({
                    ...form,
                    municipality_id: value,
                  });
                }}
                options={municipalities}
                aria-required
              />
            </FormInputBox>
          </FormRow>
          <FormRow>
            <FormInputBox title={REGISTRY_FORM.FORM.DOC_TYPE.doc_type_label}>
              <Select
                value={form.doc_type}
                dropdownStyle={{ borderRadius: '0px' }}
                className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
                style={{ width: '100%' }}
                onChange={(value) => {
                  setForm({
                    ...form,
                    doc_type: value,
                  });
                }}
                options={[
                  { value: 'Carta di identità', label: 'Carta di identità' },
                  { value: 'Patente di guida', label: 'Patente di guida' },
                  { value: 'Passaporto', label: 'Passaporto' },
                ]}
                aria-required
              />
            </FormInputBox>
            <FormInputBox
              dataValue={form.doc_no}
              onChange={handleChange}
              title={REGISTRY_FORM.FORM.DOC_NO.doc_no_label}
              name={REGISTRY_FORM.FORM.DOC_NO.doc_no_data}
              placeHolder={REGISTRY_FORM.FORM.DOC_NO.doc_no_placeholder}
            />
          </FormRow>
          <HeaderLineSection title={REGISTRY_FORM.FORM.details} />
          <FormRow>
            <FormInputBox title={REGISTRY_FORM.FORM.RECIPIENT.recipient_label}>
              <Select
                value={form.recipient?.id}
                dropdownStyle={{ borderRadius: '0px' }}
                className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
                style={{ width: '100%' }}
                onChange={(value) => {
                  setForm({
                    ...form,
                    recipient_id: value,
                  });
                }}
                options={recipients}
                aria-required
              />
            </FormInputBox>
            <FormInputBox
              title={REGISTRY_FORM.FORM.EMP_STATUS.emp_status_label}
            >
              <Select
                value={form.emp_status?.id}
                dropdownStyle={{ borderRadius: '0px' }}
                className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
                style={{ width: '100%' }}
                onChange={(value) => {
                  setForm({
                    ...form,
                    emp_status_id: value,
                  });
                }}
                options={empStatuses}
                aria-required
              />
            </FormInputBox>
            <FormInputBox title={REGISTRY_FORM.FORM.AGE.age_label}>
              <Select
                value={form.age?.id}
                dropdownStyle={{ borderRadius: '0px' }}
                className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
                style={{ width: '100%' }}
                onChange={(value) => {
                  setForm({
                    ...form,
                    age_id: value,
                  });
                }}
                options={ages}
                aria-required
              />
            </FormInputBox>
          </FormRow>
          <FormRow>
            <FormInputBox
              width="w-full"
              title={REGISTRY_FORM.FORM.QUALIFICATION.qualification_label}
            >
              <Select
                value={form.qualification?.id}
                dropdownStyle={{ borderRadius: '0px' }}
                className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
                style={{ width: '100%' }}
                onChange={(value) => {
                  setForm({
                    ...form,
                    qualification_id: value,
                  });
                }}
                options={qualifications}
                aria-required
              />
            </FormInputBox>
          </FormRow>
          <FormRow>
            <FormInputBox
              dataValue={form.court}
              onChange={handleChange}
              title={REGISTRY_FORM.FORM.COURT.court_label}
              name={REGISTRY_FORM.FORM.COURT.court_data}
              placeHolder={REGISTRY_FORM.FORM.COURT.court_placeholder}
            />
            <FormInputBox
              dataValue={form.tutor}
              onChange={handleChange}
              title={REGISTRY_FORM.FORM.TUTOR.tutor_label}
              name={REGISTRY_FORM.FORM.TUTOR.tutor_data}
              placeHolder={REGISTRY_FORM.FORM.TUTOR.tutor_placeholder}
            />
            <FormInputBox
              dataValue={form.tutor_doc_no}
              onChange={handleChange}
              title={REGISTRY_FORM.FORM.TUTOR_DOC_NO.tutor_doc_no_label}
              name={REGISTRY_FORM.FORM.TUTOR_DOC_NO.tutor_doc_no_data}
              placeHolder={
                REGISTRY_FORM.FORM.TUTOR_DOC_NO.tutor_doc_no_placeholder
              }
            />
          </FormRow>
          <FormRow>
            <FormInputBox
              title={REGISTRY_FORM.FORM.INCOME.income_label}
              width="w-1/3"
            >
              <Input
                prefix={
                  <EuroSymbolImage
                    className={`w-[14px] h-[14px] ${String(form.income).length !== 0 ? 'fill-gray_100' : 'fill-[#bfbfbf]'}`}
                  />
                }
                onKeyDown={(e) => {
                  if (e.key === '.') {
                    e.preventDefault();
                  }
                }}
                value={String(form.income)}
                type="number"
                placeholder={REGISTRY_FORM.FORM.INCOME.income_placeholder}
                onChange={handleChange}
                className="font-inter font-normal text-[16px]"
                name={REGISTRY_FORM.FORM.INCOME.income_data}
                addonAfter={
                  <Cascader
                    id="cascader"
                    dropdownStyle={{ borderRadius: '0px' }}
                    dropdownMenuColumnStyle={{ borderRadius: '0px' }}
                    options={incomeyears}
                    placeholder={getCurrentYear()}
                    style={{
                      width: 100,
                      backgroundColor: '#f2effe',
                    }}
                    onChange={(value) => {
                      setForm({
                        ...form,
                        income_year: value[0],
                      });
                    }}
                  />
                }
              />
            </FormInputBox>

            <FormInputBox
              dataValue={form.phone}
              width="w-1/3"
              onChange={handleChange}
              title={REGISTRY_FORM.FORM.PHONE.phone_label}
              name={REGISTRY_FORM.FORM.PHONE.phone_data}
              placeHolder={REGISTRY_FORM.FORM.PHONE.phone_placeholder}
            />
            <FormInputBox
              dataValue={form.email}
              width="w-1/3"
              onChange={handleChange}
              title={REGISTRY_FORM.FORM.EMAIL.email_label}
              name={REGISTRY_FORM.FORM.EMAIL.email_data}
              placeHolder={REGISTRY_FORM.FORM.EMAIL.email_placeholder}
            />
          </FormRow>
          <div className="flex justify-end">
            <CustomButton
              background="#271485"
              textColor="#F7F8FB"
              textButton={REGISTRY_FORM.FORM.save_button}
              htmlType="submit"
              isBlock={false}
            />
          </div>
        </form>
      </Content>
    </WindowBox>
  );
}

export default RegistryDetailPage;
