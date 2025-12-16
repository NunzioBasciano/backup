'use client';
import { getCustomer } from '@/helpers/customers';
import { CustomersProps } from '@/types/logged/registry/CustomersProps';
import { useEffect, useState } from 'react';
import CustomButtonText from '../CustomButtonText';
import CloseImage from '../../../public/close.svg';
import DetailCardBox from './DetailCardBox';
import DetailCardRow from './DetailCardRow';
import { toEuroString } from '@/helpers';
import { DETAIL_CARD } from '@/constants/registry/detailCard';
import { formattDateWithDay } from '@/helpers/function/formattDateWithDay';

export default function DetailCard() {
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [userId, setUserId] = useState<number | null>(null);
  const [user, setUser] = useState<CustomersProps | null>(null);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'detail') {
        setUserId(event.data.value.id);
        setIsDetailOpen(event.data.value.isDetail);
      }
    };

    window.addEventListener('message', handleMessage);

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  useEffect(() => {
    setUser(null);
    const getData = async () => {
      if (userId) {
        const user = await getCustomer(userId);
        if (user) {
          setUser(user);
        }
      }
    };
    getData();
  }, [userId]);

  const closeMenu = () => setIsDetailOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      closeMenu();
    };

    window.addEventListener('click', handleScroll);
    return () => {
      window.removeEventListener('click', handleScroll);
    };
  }, []);

  if (!isDetailOpen || userId === null) return null;

  return (
    <>
      {isDetailOpen && user && (
        <div className="fixed inset-0 z-40 ">
          <div
            className="absolute inset-0 bg-black bg-opacity-30 "
            onClick={() => setIsDetailOpen(false)}
          />

          <div className="fixed top-0 right-0 w-1/2  h-screen overflow-y-auto bg-white  z-50 p-[20px]">
            <div className="flex items-center justify-between mb-[30px]">
              <h2 className="font-grotesk font-medium text-[24px] leading-[32px] tracking-[-1px] text-gray_100">
                {user ? user?.firstname + ' ' + user?.lastname : ''}
              </h2>
              <CustomButtonText
                onCLick={() => setIsDetailOpen(false)}
                childrenRight={true}
              >
                <CloseImage className="w-[13px] h-[13px] fill-[#1C1B1F]" />
              </CustomButtonText>
            </div>

            {user && (
              <>
                <DetailCardBox>
                  <DetailCardRow
                    label_1={DETAIL_CARD.CF_CODE}
                    value_1={user?.cf_code}
                    label_2={DETAIL_CARD.SEX}
                    value_2={user?.sex === 'M' ? 'Maschio' : 'Femmina'}
                    isBordered={true}
                  />
                  <DetailCardRow
                    label_1={DETAIL_CARD.BIRTH_PLACE}
                    value_1={user?.birth_place}
                    label_2={DETAIL_CARD.BIRTH_DATE}
                    value_2={formattDateWithDay(user?.birth_date)}
                    isBordered={true}
                  />
                  <DetailCardRow
                    label_1={DETAIL_CARD.ADDRESS}
                    value_1={user?.address}
                    label_2={DETAIL_CARD.MUNICIPALITY}
                    value_2={user?.municipality?.name}
                    isBordered={true}
                  />
                  <DetailCardRow
                    label_1={DETAIL_CARD.DOC_TYPE}
                    value_1={user?.doc_type}
                    label_2={DETAIL_CARD.DOC_NO}
                    value_2={user?.doc_no}
                    isBordered={false}
                  />
                </DetailCardBox>
                <DetailCardBox>
                  <DetailCardRow
                    label_1={DETAIL_CARD.RECIPIENT}
                    value_1={user?.recipient?.descr || ''}
                    isBordered={true}
                  />
                  <DetailCardRow
                    label_1={DETAIL_CARD.EMP_STATUS}
                    value_1={user?.emp_status?.descr || ''}
                    isBordered={true}
                  />
                  <DetailCardRow
                    label_1={DETAIL_CARD.AGE}
                    value_1={user?.age?.descr || ''}
                    isBordered={true}
                  />
                  <DetailCardRow
                    label_1={DETAIL_CARD.QUALIFICATION}
                    value_1={user?.qualification?.descr || ''}
                    isBordered={false}
                  />
                </DetailCardBox>
                <DetailCardBox>
                  <DetailCardRow
                    label_1={DETAIL_CARD.COURT}
                    value_1={user?.court || ''}
                    isBordered={true}
                  />
                  {user.tutor && user.tutor_doc_no && (
                    <DetailCardRow
                      label_1={DETAIL_CARD.TUTOR}
                      value_1={user?.tutor}
                      label_2={DETAIL_CARD.TUTOR_DOC_NO}
                      value_2={user?.tutor_doc_no}
                      isBordered={true}
                    />
                  )}
                  <DetailCardRow
                    label_1={DETAIL_CARD.INCOME}
                    value_1={toEuroString(String(user?.income))}
                  />
                </DetailCardBox>
                <DetailCardBox>
                  <DetailCardRow
                    label_1={DETAIL_CARD.PHONE}
                    value_1={user?.phone}
                    label_2={DETAIL_CARD.EMAIL}
                    value_2={user?.email}
                  />
                </DetailCardBox>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
