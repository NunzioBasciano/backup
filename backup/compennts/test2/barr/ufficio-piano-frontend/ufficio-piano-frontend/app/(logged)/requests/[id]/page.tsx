'use client';
import Content from '@/components/logged/Content';
import CustomButton from '@/components/logged/CustomButton';
import Header from '@/components/logged/Header';
import RequestCard from '@/components/logged/requests/RequestCard';
import StatusCard from '@/components/logged/requests/StatusCard';
import WindowBox from '@/components/logged/WindowBox';
import { REQUEST_DETAIL_PAGE } from '@/constants/requests/requestDetailPage';
import { useToast } from '@/context/ToastProvider';
import { formatDateWithMonthName } from '@/helpers/function/formattDateWithMonthStringed';
import {
  RequestsProps,
  UseFetchVoucherRequests,
  UsePostRequest,
} from '@/helpers/requests';
import TextArea from 'antd/es/input/TextArea';
import { useSession } from 'next-auth/react';
import { useParams } from 'next/navigation';

import React, { useEffect, useState } from 'react';

interface ContainersState {
  [key: string]: RequestsProps[];
}

function RequestDetailPage() {
  const { showToast } = useToast();
  const param = useParams();
  const voucherId = Number(param.id);
  const { data: voucher, status } = UseFetchVoucherRequests({ id: voucherId });
  const { data: session } = useSession();
  const levelId = session?.user.user_data.level_id;
  const admin = levelId === 1;
  const operator = levelId === 2;
  const { postRequest, message, isSuccess } = UsePostRequest();
  const emptyMessages: Record<string, any> = {
    /* componente */
    div1:
      admin || operator ? (
        <StatusCard
          imageLink="/auth/login.svg"
          label={REQUEST_DETAIL_PAGE.DRAGGABLE_SECTION.admin_trasmitted_card}
          createDate={
            voucher ? formatDateWithMonthName(voucher?.created_at) : ''
          }
        />
      ) : (
        <div className="px-[100px]">
          {REQUEST_DETAIL_PAGE.DRAGGABLE_SECTION.operator_trasmitted_card}
        </div>
      ),
    div2: admin ? (
      <StatusCard
        imageLink="/requests/waiting.svg"
        label={REQUEST_DETAIL_PAGE.DRAGGABLE_SECTION.admin_completed_card}
        createDate={voucher ? formatDateWithMonthName(voucher?.created_at) : ''}
        isComplited={true}
        operatorName="Nome Cognome"
      />
    ) : (
      <div className="px-[100px]">
        {REQUEST_DETAIL_PAGE.DRAGGABLE_SECTION.operator_completed_card}
      </div>
    ),
    div3: operator ? (
      <div className="px-[100px]"></div>
    ) : (
      <div className="px-[100px]">
        {REQUEST_DETAIL_PAGE.DRAGGABLE_SECTION.admin_payed_card}
      </div>
    ),
  };
  const [containers, setContainers] = useState<ContainersState>({
    div1: [],
    div2: [],
    div3: [],
  });
  useEffect(() => {
    if (voucher) {
      switch (status) {
        case 1:
          setContainers({
            div1: [voucher],
            div2: [],
            div3: [],
          });
          break;
        case 2:
          setContainers({
            div1: [],
            div2: [voucher],
            div3: [],
          });
          break;
        case 3:
          setContainers({
            div1: [],
            div2: [],
            div3: [voucher],
          });
          break;
        default:
          null;
      }
    }
  }, [status, voucher]);

  const handleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    fromDiv: string,
    item: RequestsProps,
  ) => {
    e.dataTransfer.setData('fromDiv', fromDiv);
    e.dataTransfer.setData('item', JSON.stringify(item));
  };

  const handleDrop = async (
    e: React.DragEvent<HTMLDivElement>,
    toDiv: string,
  ) => {
    e.preventDefault();
    const fromDiv = e.dataTransfer.getData('fromDiv');
    const item: RequestsProps = JSON.parse(e.dataTransfer.getData('item'));

    if (fromDiv === toDiv) return;

    setContainers((prev) => {
      const updated = { ...prev };
      updated[fromDiv] = updated[fromDiv].filter((i) => i.id !== item.id);
      updated[toDiv] = [...updated[toDiv], item];
      return updated;
    });
    try {
      if (toDiv === 'div2') {
        const res = await postRequest({ requestStatus: '2', voucherId });
        if (res.status === 200) {
          showToast('success', res.data.response || 'Completato');
        }
      } else if (toDiv === 'div3') {
        const res = await postRequest({ requestStatus: '3', voucherId });
        if (res.status === 200) {
          showToast('success', res.data.response || 'Completato');
        }
      }
    } catch (err) {
      showToast('error', 'Errore nella richiesta');
    }
  };

  const allowDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  return (
    <WindowBox>
      <Header
        title={
          REQUEST_DETAIL_PAGE.HEADER.title + ' ' + (voucher?.voucher_code || '')
        }
      />

      <Content flexCol="flex-col">
        <div className="flex gap-[10px] w-ful font-inter font-normal uppercase text-[14px] leading-[100%] text-gray_40 tracking-[0px] ">
          <div className="w-1/3">
            {REQUEST_DETAIL_PAGE.DRAGGABLE_SECTION.transmitted}
          </div>
          <div className="w-1/3">
            {REQUEST_DETAIL_PAGE.DRAGGABLE_SECTION.completed}
          </div>
          <div className="w-1/3">
            {REQUEST_DETAIL_PAGE.DRAGGABLE_SECTION.paid}
          </div>
        </div>
        <div className="flex gap-[10px]">
          {Object.entries(containers).map(([divId, items]) => (
            <div
              className="w-1/3 request-div-droppable"
              key={divId}
              onDrop={(e) => {
                if (
                  (operator && divId === 'div3') ||
                  (operator && divId === 'div1')
                ) {
                  e.preventDefault();
                  return;
                } else if (
                  (admin && divId === 'div1') ||
                  (admin && divId === 'div2')
                ) {
                  e.preventDefault();
                  return;
                }
                handleDrop(e, divId);
              }}
              onDragOver={(e) => {
                if (!(operator && divId === 'div2')) {
                  allowDrop(e);
                }
                if (!(admin && divId === 'div3')) {
                  allowDrop(e);
                } else {
                  e.preventDefault();
                }
              }}
            >
              {items.length === 0 ? (
                <div className="flex items-center justify-center w-full h-full text-center text-gray_40">
                  {emptyMessages[divId]}
                </div>
              ) : (
                items.map((item, idx) => (
                  <RequestCard
                    key={idx}
                    onDrag={handleDragStart}
                    index={idx}
                    divId={divId}
                    item={item && item}
                  />
                ))
              )}
            </div>
          ))}
        </div>
        <div className="py-[10px] font-inter font-medium text-[12px] leading-[100%] uppercase text-gray_40">
          {REQUEST_DETAIL_PAGE.REQUESTS.title}
        </div>
        <div className="flex gap-[15px] py-[8px] font-inter font-normal text-[14px] leading-[100%] tracking-[0px] border-t-[1px] border-b-[1px] border-[#e2e2e2]">
          <div className="py-[2px] px-[4px] bg-gray_10 text-gray_50">
            11 Marzo 2025
          </div>
          <div className="text-gray_100">
            {REQUEST_DETAIL_PAGE.REQUESTS.message} “messaggio integrazione”
          </div>
        </div>

        <form action="">
          <div className="font-inter font-medium text-[12px] leading-[100%] uppercase text-gray_40 mb-[4px]">
            {REQUEST_DETAIL_PAGE.FORM.title_form}
          </div>
          <div className="mb-[4px]">
            {operator && (
              <TextArea
                className="w-[400px]"
                onChange={(e) => console.log(e.target.value)}
                placeholder={
                  REQUEST_DETAIL_PAGE.FORM.input_text_area_placeholder
                }
                autoSize={{ minRows: 3, maxRows: 5 }}
              />
            )}
          </div>
          <CustomButton
            background="#271485"
            textColor="#F7F8FB"
            textButton={REQUEST_DETAIL_PAGE.FORM.button}
            htmlType="submit"
          />
        </form>
      </Content>
    </WindowBox>
  );
}

export default RequestDetailPage;
