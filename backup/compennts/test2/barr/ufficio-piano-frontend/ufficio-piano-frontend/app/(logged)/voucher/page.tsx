'use client';
import Header from '@/components/logged/Header';
import LinkCustom from '@/components/logged/LinkCustom';
import WindowBox from '@/components/logged/WindowBox';
import { DatePicker, Input, Tabs } from 'antd';
import React, { useEffect, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { VOUCHER_PAGE } from '@/constants/voucher/voucher-page';
import Content from '@/components/logged/Content';
import TabVoucher from '@/components/logged/voucher/TabVoucher';
import TabVoucherContent from '@/components/logged/voucher/TabVoucherContent';
import { UseFetchVouchers, VoucherProps } from '@/helpers/voucher';
import PaginationComponent from '@/components/logged/PaginationComponent';

const { RangePicker } = DatePicker;

function VoucherPage() {
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filter, setFilter] = useState({
    date_from: '',
    date_to: '',
  });
  const [search, setSearch] = useState('');
  const [activeKey, setActiveKey] = useState('1');
  const [isActive, setIsActive] = useState({
    tab1: true,
    tab2: false,
  });
  const {
    data: vouchers,
    total,
    perPage,
    isFetching,
    refetch,
  } = UseFetchVouchers({
    page,
    search,
    issue_date_from: filter.date_from,
    issue_date_to: filter.date_to,
  });

  const onChange = (key: string) => {
    setActiveKey(key);
    setIsActive({
      tab1: key === '1',
      tab2: key === '2',
    });
  };

  useEffect(() => {
    if (total && perPage) {
      setTotalPages(Math.ceil(total / perPage));
    }
  }, [total, perPage]);

  const isFlatRateFilterVoucher = (
    array: VoucherProps[],
    isFlatRate: boolean,
  ) => {
    return array.filter((el) => el.is_flat_rate === isFlatRate) || [];
  };

  return (
    <WindowBox
      isEnd={false}
      footer={
        totalPages > 1 ? (
          <PaginationComponent setPage={setPage} totalPage={totalPages} />
        ) : null
      }
    >
      <Header title={VOUCHER_PAGE.HEADER.title}>
        <Input
          className="rounded-[0px] py-[4px] border-[1px] border-gray_10 font-inter font-normal text-[16px] leading-[24px] tracking-[0px] w-[360px]"
          type={VOUCHER_PAGE.HEADER.INPUT.input_type}
          placeholder={VOUCHER_PAGE.HEADER.INPUT.input_placeholder}
          onChange={(e) => setSearch(e.target.value)}
          required={true}
          prefix={<SearchOutlined className="!mr-[10px]" color="#0B0B0B" />}
        />
        <RangePicker
          placeholder={[
            VOUCHER_PAGE.HEADER.RANGE_PICKER.range_picker_date_from_placeholder,
            VOUCHER_PAGE.HEADER.RANGE_PICKER.range_picker_date_to_placeholder,
          ]}
          className="w-[360px] rounded-[0px] py-[4px] border-[1px] border-gray_10 font-inter font-normal  !leading-[24px] tracking-[0px]"
          onChange={(_, dateStrings) => {
            setFilter({
              ...filter,
              date_from: dateStrings[0],
              date_to: dateStrings[1],
            });
          }}
        />
        <LinkCustom
          textButton={VOUCHER_PAGE.HEADER.new_voucher_button}
          link={'/voucher/new'}
        />
      </Header>
      <Content>
        <Tabs
          className="tabs-3"
          onChange={onChange}
          activeKey={activeKey}
          defaultActiveKey="1"
          items={[
            {
              label: (
                <TabVoucher
                  voucherLength={
                    vouchers
                      ? isFlatRateFilterVoucher(vouchers, false).length
                      : 0
                  }
                  label="Orari"
                  isActive={isActive.tab1}
                />
              ),
              key: '1',
              children: (
                <TabVoucherContent
                  vouchers={isFlatRateFilterVoucher(vouchers || [], false)}
                />
              ),
            },
            {
              label: (
                <TabVoucher
                  voucherLength={
                    vouchers
                      ? isFlatRateFilterVoucher(vouchers, true).length
                      : 0
                  }
                  label="Mensili"
                  isActive={isActive.tab2}
                />
              ),
              key: '2',
              children: (
                <TabVoucherContent
                  vouchers={isFlatRateFilterVoucher(vouchers || [], true)}
                />
              ),
            },
          ]}
        />
      </Content>
    </WindowBox>
  );
}

export default VoucherPage;
