'use client';
import React from 'react';
import FormRow from '../projects/FormRow';
import FormInputBox from '../FormInputBox';
import { DatePicker, Select } from 'antd';
import { NEW_VOUCHER } from '@/constants/voucher/newVoucher';
import { NewVoucherProps } from '@/types/logged/vouchers/newVoucher';
import { SelectProps } from '@/types/logged/selectProps';
import { EditVoucherProps } from '@/app/(logged)/voucher/[id]/edit/page';
import dayjs from 'dayjs';
const { RangePicker } = DatePicker;

interface TabNewVoucherContentProps {
  setNewVoucherContentForm?: React.Dispatch<
    React.SetStateAction<NewVoucherProps>
  >;

  setEditVoucherContentForm?: React.Dispatch<
    React.SetStateAction<EditVoucherProps>
  >;

  isForfait: boolean;
  error: ErrorPostVoucherProps;
  companySelect: SelectProps[] | [];
  initialValue?: InitialValueProps;
}

interface InitialValueProps {
  cig: string;
  grantDet: string;
  issueDateFrom: string;
  issueDateTo: string;
  idUser: number;
  grantAmount: number;
}

interface ErrorPostVoucherProps {
  cig: {
    cig: string;
  };
  grant_det: {
    grant_det: string;
  };
  issue_date_from: {
    issue_date_from: string;
  };
  issue_date_to: {
    issue_date_to: string;
  };
  grant_amount: {
    grant_amount: string;
  };
}

function TabNewVoucherContent(props: TabNewVoucherContentProps) {
  const {
    setNewVoucherContentForm,
    setEditVoucherContentForm,
    isForfait,
    error,
    companySelect,
    initialValue,
  } = props;
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    if (setNewVoucherContentForm) {
      setNewVoucherContentForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
    if (setEditVoucherContentForm) {
      setEditVoucherContentForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };
  return (
    <>
      <FormRow marginBottom="mb-[30px]">
        <FormInputBox
          onChange={handleChange}
          title={NEW_VOUCHER.FORM.TAB_CONTENT.cig_label}
          name={NEW_VOUCHER.FORM.TAB_CONTENT.cig_data}
          placeHolder={NEW_VOUCHER.FORM.TAB_CONTENT.cig_placeholder}
          errorMessage={error.cig?.cig ?? ''}
          dataValue={initialValue?.cig}
        />
        <FormInputBox
          onChange={handleChange}
          title={NEW_VOUCHER.FORM.TAB_CONTENT.concession_label}
          name={NEW_VOUCHER.FORM.TAB_CONTENT.concession_data}
          placeHolder={NEW_VOUCHER.FORM.TAB_CONTENT.concession_placeholder}
          errorMessage={error.grant_det?.grant_det ?? ''}
          dataValue={initialValue?.grantDet}
        />
      </FormRow>
      <FormRow marginBottom="mb-[20px]">
        <FormInputBox
          title={NEW_VOUCHER.FORM.TAB_CONTENT.date_voucher_label}
          errorMessage={error.issue_date_from?.issue_date_from ?? ''}
          errorMessage2={error.issue_date_to?.issue_date_to ?? ''}
        >
          <RangePicker
            {...(initialValue?.issueDateFrom && initialValue?.issueDateTo
              ? {
                  value: [
                    dayjs(initialValue.issueDateFrom),
                    dayjs(initialValue.issueDateTo),
                  ],
                }
              : {})}
            className="w-full rounded-[0px] py-[4px] border-[1px] border-gray_10 font-inter font-normal  !leading-[24px] tracking-[0px]"
            onChange={(_, dateStrings) => {
              const updatedForm = {
                issue_date_from: dateStrings[0],
                issue_date_to: dateStrings[1],
              };
              if (setNewVoucherContentForm) {
                setNewVoucherContentForm((prev) => ({
                  ...prev,
                  ...updatedForm,
                }));
              }
              if (setEditVoucherContentForm) {
                setEditVoucherContentForm((prev) => ({
                  ...prev,
                  ...updatedForm,
                }));
              }
            }}
          />
        </FormInputBox>
        <FormInputBox title={NEW_VOUCHER.FORM.TAB_CONTENT.cooperative_label}>
          <Select
            value={initialValue?.idUser}
            dropdownStyle={{ borderRadius: '0px' }}
            className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
            style={{ width: '100%' }}
            placeholder={NEW_VOUCHER.FORM.TAB_CONTENT.cooperative_placeholder}
            onChange={(value) => {
              const updatedForm = {
                id_user: value,
              };
              if (setNewVoucherContentForm) {
                setNewVoucherContentForm((prev) => ({
                  ...prev,
                  ...updatedForm,
                }));
                if (setEditVoucherContentForm) {
                  setEditVoucherContentForm((prev) => ({
                    ...prev,
                    ...updatedForm,
                  }));
                }
              }
            }}
            options={companySelect}
            aria-required
          />
        </FormInputBox>
      </FormRow>
      {isForfait && (
        <FormRow marginBottom="mb-[30px]">
          <FormInputBox
            width="w-full"
            onChange={handleChange}
            dataValue={String(initialValue?.grantAmount) || ''}
            title={NEW_VOUCHER.FORM.TAB_CONTENT.voucher_amount_label}
            name={NEW_VOUCHER.FORM.TAB_CONTENT.voucher_amount_data}
            placeHolder={
              NEW_VOUCHER.FORM.TAB_CONTENT.voucher_amount_placeholder
            }
            inputType="number"
            isEuro={true}
            errorMessage2={
              Array.isArray(error.grant_amount?.grant_amount)
                ? error.grant_amount.grant_amount.join(', ')
                : error.grant_amount?.grant_amount || ''
            }
            errorMessage={
              Array.isArray(error.grant_amount)
                ? error.grant_amount[0]
                : typeof error.grant_amount === 'string'
                  ? error.grant_amount
                  : ''
            }
          />
        </FormRow>
      )}
    </>
  );
}

export default TabNewVoucherContent;
