import React from 'react';
import TableHead from '../TableHead';
import { tableheadVoucher } from '@/constants/voucher/tableheadVoucher';
import TabContentBody from '../users/TabContentBody';
import { VoucherProps } from '@/helpers/voucher';
import { formattDate } from '@/helpers/function/formattDate';
import { toEuroString } from '@/helpers';

interface TabVoucherContentProps {
  vouchers: VoucherProps[];
}
function TabVoucherContent(props: TabVoucherContentProps) {
  const { vouchers } = props;
  return (
    <>
      <section>
        <table className="w-full table-fixed  mt-[10px]">
          <TableHead headerColumn={tableheadVoucher} />
          <tbody className="w-full">
            {vouchers &&
              vouchers?.map((item, i) => (
                <TabContentBody
                  id={item.id}
                  key={i}
                  type="12"
                  idVoucher={item.voucher_code}
                  beneficiaryName={
                    item.beneficiary.firstname + ' ' + item.beneficiary.lastname
                  }
                  dateStart_dateEnd={
                    formattDate(item.issue_date_from) +
                    ' - ' +
                    formattDate(item.issue_date_to)
                  }
                  totalAmount={toEuroString(item.amount)}
                  grantAmount={toEuroString(item.grant_amount)}
                />
              ))}
          </tbody>
        </table>
      </section>
    </>
  );
}

export default TabVoucherContent;
