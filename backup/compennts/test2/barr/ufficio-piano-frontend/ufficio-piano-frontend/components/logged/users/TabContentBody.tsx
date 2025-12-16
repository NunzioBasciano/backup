import { TabContentBodyProps } from '@/types/logged/users/tabContentBody';
import { Button } from 'antd';
import React from 'react';
import { MoreOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import DropdownComponent from '../DropdownComponent';
import { toEuroString } from '@/helpers';
import CustomButtonText from '../CustomButtonText';
import ArrowRightImage from '../../../public/arrow_right_alt.svg';

function TabContentBody(props: TabContentBodyProps) {
  const {
    type,
    firstname,
    lastname,
    email,
    emp_status,
    status,
    buttonText,
    municipality,
    company_name,
    cf_code,
    projectName,
    dateStart_dateEnd,
    totalAmount,
    lentiniAmount,
    carlentiniAmount,
    francofonteAmount,
    cup,
    id,
    serviceCode,
    serviceDescr,
    actionDescr,
    actionId,
    municipalityName,
    municipalityAmount,
    setIsModalOpen,
    municipality_id,
    setServiceId,
    idVoucher,
    beneficiaryName,
    grantAmount,
    cooperativeName,
    voucherCode,
    isCooperative,
  } = props;
  const router = useRouter();

  return (
    <>
      {type === '1' && (
        <tr className="border-b-['#E2E2E2'] border-b-[1px] font-inter font-normal  text-[14px] leading-[100%] tracking-[0px] text-gray_100">
          <td className="w-1/5 py-[10px]">{firstname}</td>
          <td className="w-1/5 py-[10px]">{lastname}</td>
          <td className="w-1/5 py-[10px]">
            <a
              href={`mailto:${email}`}
              className=" font-inter font-normal  text-[14px] leading-[100%] tracking-[0px] text-gray_100 underline hover:underline"
            >
              {email}
            </a>
          </td>
          <td className="w-1/5 py-[10px]">
            <div className="flex items-center gap-[6px] ">
              <div
                className={`w-[8px] h-[8px] ${emp_status?.id === 0 ? 'bg-[#da7263]' : 'bg-[#6EB481]'}`}
              ></div>
              <p>{emp_status?.id === 0 ? 'Non attivo' : 'Attivo'}</p>
            </div>
          </td>
          <td className="w-1/5 py-[10px]">
            <Button
              type="link"
              className="p-[0px] underline !text-indigo_base "
            >
              {buttonText}
            </Button>
          </td>
        </tr>
      )}
      {type === '2' && (
        <tr className="border-b-['#E2E2E2'] border-b-[1px] font-inter font-normal  text-[14px] leading-[100%] tracking-[0px] text-gray_100">
          <td className="w-1/6 py-[10px]">{firstname}</td>
          <td className="w-1/6 py-[10px]">{lastname}</td>
          <td className="w-1/6 py-[10px]">
            <a
              href={`mailto:${email}`}
              className=" font-inter font-normal  text-[14px] leading-[100%] tracking-[0px] text-gray_100 underline hover:underline"
            >
              {email}
            </a>
          </td>
          <td className="w-1/6 py-[10px]">
            <div className="flex items-center gap-[6px] ">
              <div
                className={`w-[8px] h-[8px] ${emp_status?.id === 0 ? 'bg-[#da7263]' : 'bg-[#6EB481]'}`}
              ></div>
              <p>{emp_status?.id === 0 ? 'Non attivo' : 'Attivo'}</p>
            </div>
          </td>
          <td className="w-1/6 py-[10px]">
            {municipality_id === 1
              ? 'Lentini'
              : municipality_id === 2
                ? 'Carlentini'
                : 'Francofonte'}
          </td>

          <td className="w-1/6 py-[10px]">
            <Button
              type="link"
              className="p-[0px] underline !text-indigo_base "
            >
              {buttonText}
            </Button>
          </td>
        </tr>
      )}
      {type === '3' && (
        <tr className="border-b-['#E2E2E2'] border-b-[1px] font-inter font-normal  text-[14px] leading-[100%] tracking-[0px] text-gray_100">
          <td className="w-1/6 py-[10px]">{company_name}</td>
          <td className="w-1/6 py-[10px]">{cf_code}</td>
          <td className="w-1/6 py-[10px]">
            <a
              href={`mailto:${email}`}
              className=" font-inter font-normal  text-[14px] leading-[100%] tracking-[0px] text-gray_100 underline hover:underline"
            >
              {email}
            </a>
          </td>
          <td className="w-1/6 py-[10px]">
            <div className="flex items-center gap-[6px] ">
              <div
                className={`w-[8px] h-[8px] ${emp_status?.id === 0 ? 'bg-[#da7263]' : 'bg-[#6EB481]'}`}
              ></div>
              <p>{emp_status?.id === 0 ? 'Non attivo' : 'Attivo'}</p>
            </div>
          </td>
          <td className="w-1/6 py-[10px]">
            {' '}
            {municipality_id === 1
              ? 'Lentini'
              : municipality_id === 2
                ? 'Carlentini'
                : 'Francofonte'}
          </td>

          <td className="w-1/6 py-[10px]">
            <Button
              type="link"
              className="p-[0px] underline !text-indigo_base "
            >
              {buttonText}
            </Button>
          </td>
        </tr>
      )}
      {type === '4' && (
        <tr className="w- full border-b-['#E2E2E2'] border-b-[1px] font-inter font-normal  text-[14px] leading-[100%] tracking-[0px] text-gray_100">
          <td className="w-[18.27%] py-[10px]">{firstname}</td>
          <td className="w-[18.27%] py-[10px]">{lastname}</td>
          <td className="w-[18.27%] py-[10px] uppercase">{cf_code}</td>

          <td className="w-[18.27%] py-[10px]">
            <div className="flex items-center gap-[6px] ">
              <div
                className={`w-[8px] h-[8px] ${emp_status && emp_status.id === 0 ? 'bg-[#da7263]' : 'bg-[#6EB481]'}`}
              ></div>
              <p>{emp_status && emp_status.descr}</p>
            </div>
          </td>
          <td className="w-[18.27%] py-[10px]">
            {' '}
            {municipality_id === 1
              ? 'Lentini'
              : municipality_id === 2
                ? 'Carlentini'
                : 'Francofonte'}
          </td>

          <td className="w-[7%] py-[10px]">
            <Button
              type="link"
              className="p-[0px] underline !text-indigo_base "
            >
              <MoreOutlined />
            </Button>
          </td>
        </tr>
      )}
      {type === '5' && (
        <tr
          onClick={() => router.push(`/projects/${id}`)}
          className="w-full border-b border-[#E2E2E2] font-inter font-normal text-[14px] leading-[100%] tracking-[0px] text-gray_100 cursor-pointer group hover:bg-[#F0F0F0]"
        >
          <td className="w-[200px] py-[10px] group">
            <div className="whitespace-pre-line flex items-center gap-[6px]">
              <div
                className={`w-[8px] h-[8px] ${status === 0 ? 'bg-[#da7263]' : 'bg-[#6EB481]'}`}
              ></div>
              <div className="">{projectName}</div>
            </div>
          </td>
          <td className="w-[140px] py-[10px] group">{cup}</td>
          <td className="w-[160px] py-[10px] uppercase group">
            {dateStart_dateEnd}
          </td>

          <td className="w-[110px] py-[10px] group">{totalAmount}</td>
          <td className="w-[110px] py-[10px] group">{lentiniAmount}</td>
          <td className="w-[110px] py-[10px] group">{carlentiniAmount}</td>
          <td className="w-[110px] py-[10px] group">{francofonteAmount}</td>
          <td className="  ">
            {id && <DropdownComponent link={`projects`} id={id} />}
          </td>
        </tr>
      )}
      {type === '6' && (
        <tr
          onClick={() => {
            window.postMessage(
              {
                type: 'detail',
                value: {
                  id,
                  isDetail: true,
                },
              },
              '*',
            );
          }}
          className="w- full border-b-['#E2E2E2'] border-b-[1px] font-inter font-normal  text-[14px] leading-[100%] tracking-[0px] text-gray_100 hover:bg-[#F0F0F0] hover:cursor-pointer"
        >
          <td className="w-[18.27%] py-[10px]">{firstname}</td>
          <td className="w-[18.27%] py-[10px]">{lastname}</td>
          <td className="w-[18.27%] py-[10px] uppercase">{cf_code}</td>

          <td className="w-[18.27%] py-[10px]">
            <div className="flex items-center gap-[6px] ">
              <div
                className={`w-[8px] h-[8px] ${status && status === 0 ? 'bg-[#da7263]' : 'bg-[#6EB481]'}`}
              ></div>
              <p>{status == 0 ? 'Inattivo' : 'Attivo'}</p>
            </div>
          </td>
          <td className="w-[18.27%] py-[10px]">{municipalityName}</td>

          <td className="w-[7%]">
            {id && (
              <DropdownComponent link="registry" isRegistry={true} id={id} />
            )}
          </td>
        </tr>
      )}
      {type === '7' && (
        <tr
          onClick={() => router.push(`/projects/${id}`)}
          className="w-full border-b border-[#E2E2E2] font-inter font-normal text-[14px] leading-[100%] tracking-[0px] text-gray_100 cursor-pointer"
        >
          <td className="w-[15.75%] py-[10px] align-top">
            <div className="whitespace-pre-line leading-[1.2]">
              {projectName}
            </div>
          </td>
          <td className="w-[12.5%] py-[10px]">{cup}</td>
          <td className="w-[14.5%] py-[10px] uppercase">{dateStart_dateEnd}</td>
          <td className="w-[7.25%] py-[10px]">
            <div className="flex items-center gap-[6px] ">
              <div
                className={`w-[8px] h-[8px] ${status === 0 ? 'bg-[#da7263]' : 'bg-[#6EB481]'}`}
              ></div>
              <p>{status === 0 ? 'Finito' : 'Attivo'}</p>
            </div>
          </td>

          <td className="w-[12.5%] py-[10px]">{totalAmount}</td>
          {lentiniAmount !== '0,00 €' ? (
            <td className="w-[11.5%] py-[10px]">{lentiniAmount}</td>
          ) : carlentiniAmount !== '0,00 €' ? (
            <td className="w-[11.5%] py-[10px]">{carlentiniAmount}</td>
          ) : francofonteAmount !== '0,00 €' ? (
            <td className="w-[11.5%] py-[10px]">{francofonteAmount}</td>
          ) : null}
        </tr>
      )}
      {type === '8' && (
        <tr className="w-full border-b border-[#E2E2E2] font-inter font-normal text-[14px] leading-[100%] tracking-[0px] text-gray_100">
          <td className="w-[10%] py-[12px] align-top">{serviceCode}</td>
          <td className="w-[40%] py-[12px] align-top">{serviceDescr}</td>
          <td className="w-[25%] py-[12px] align-top">
            <div className="flex justify-between">
              <div className="flex items-center gap-[6px]">
                <div
                  className={`w-[8px] h-[8px] ${status === 0 ? 'bg-[#da7263]' : 'bg-[#6EB481]'}`}
                ></div>
                <div className="">{status == 0 ? 'Disattivato' : 'Attivo'}</div>
              </div>
              {id && (
                <MoreOutlined
                  onClick={() => {
                    setServiceId?.(id);
                    setIsModalOpen?.(true);
                  }}
                />
              )}
            </div>
          </td>
          <td className="w-[25%] py-[12px] align-top "></td>
        </tr>
      )}
      {type === '9' && (
        <tr
          onClick={() => router.push(`/projects/${id}/actions/${actionId}`)}
          className="w-full border-b border-[#E2E2E2] font-inter font-normal text-[14px] leading-[100%] tracking-[0px] text-gray_100 hover:bg-[#F0F0F0] hover:cursor-pointer"
        >
          <td className="w-[350px] py-[12px] align-top">{actionDescr}</td>
          <td className="w-[250px] py-[12px] align-top">{lentiniAmount}</td>
          <td className="w-[250px] py-[12px] align-top">{carlentiniAmount}</td>
          <td className="w-[250px] py-[12px] align-top">{francofonteAmount}</td>
        </tr>
      )}
      {type === '10' && (
        <tr
          /*    onClick={() => router.push(`/projects/${id}/actions/${actionId}`)} */
          className="w-full border-b border-[#E2E2E2] font-inter font-normal text-[14px] leading-[100%] tracking-[0px] text-gray_100 hover:bg-[#F0F0F0] hover:cursor-pointer"
        >
          <td className="w-[350px] py-[12px] align-top">{firstname}</td>
          <td className="w-[250px] py-[12px] align-top">{lastname}</td>
          <td className="w-[250px] py-[12px] align-top">{cf_code}</td>
          <td className="w-[250px] py-[12px] align-top flex items-center gap-[6px]">
            <div
              className={`w-[8px] h-[8px] ${status === 0 ? 'bg-[#da7263]' : 'bg-[#6EB481]'}`}
            ></div>
            <div className="">{status == 0 ? 'Disattivato' : 'Attivo'}</div>
          </td>
          <td className="w-[250px] py-[12px] align-top">{municipalityName}</td>
          <td className="w-[250px] py-[12px] align-top">
            {toEuroString(totalAmount ?? '0') || '0,00 €'}
          </td>
        </tr>
      )}
      {type === '11' && (
        <tr
          onClick={() => router.push(`/projects/${id}/actions/${actionId}`)}
          className="w-full border-b border-[#E2E2E2] font-inter font-normal text-[14px] leading-[100%] tracking-[0px] text-gray_100 hover:bg-[#F0F0F0] hover:cursor-pointer"
        >
          <td className="w-[350px] py-[12px] align-top">{actionDescr}</td>
          <td className="w-[250px] py-[12px] align-top">
            {toEuroString(String(municipalityAmount))}
          </td>
          <td className="w-[350px] py-[12px] align-top"></td>
          <td className="w-[350px] py-[12px] align-top"></td>
        </tr>
      )}
      {type === '12' && (
        <tr
          onClick={() => router.push(`/voucher/${id}/edit`)}
          className="w-full border-b border-[#E2E2E2] font-inter font-normal text-[14px] leading-[100%] tracking-[0px] text-gray_100 hover:bg-[#F0F0F0] hover:cursor-pointer"
        >
          <td className="w-[18%] py-[12px] align-top">{idVoucher}</td>
          <td className="w-[18%] py-[12px] align-top">{beneficiaryName}</td>
          <td className="w-[18%] py-[12px] align-top">{dateStart_dateEnd}</td>
          <td className="w-[18%] py-[12px] align-top">{totalAmount}</td>
          <td className="w-[18%] py-[12px] align-top">{grantAmount}</td>

          <td className="w-[10%] ">
            {id && (
              <DropdownComponent link="voucher" isRegistry={false} id={id} />
            )}
          </td>
        </tr>
      )}
      {type === '13' && (
        <tr
          onClick={() => router.push(`/requests/${id}`)}
          className="w-full border-b border-[#E2E2E2] font-inter font-normal text-[14px] leading-[100%] tracking-[0px] text-gray_100 hover:bg-[#F0F0F0] hover:cursor-pointer"
        >
          <td className="w-[18%] py-[12px] align-top">{cooperativeName}</td>
          <td className="w-[18%] py-[12px] align-top">{projectName}</td>
          <td className="w-[18%] py-[12px] align-top">{voucherCode}</td>
          <td className="w-[18%] py-[12px] align-top">{dateStart_dateEnd}</td>
          <td className="w-[15%] py-[12px] align-top">{totalAmount}</td>
          <td className="w-[13%] text-left">
            {!isCooperative && (
              <CustomButtonText
                onCLick={() => router.push(`/requests/${id}`)}
                childrenRight={true}
                textButton="Vedi richiesta"
              >
                <ArrowRightImage className="w-[11.25px] h-[8.48px] fill-indigo_base" />
              </CustomButtonText>
            )}
          </td>
        </tr>
      )}
    </>
  );
}

export default TabContentBody;
