'use client';

import React from 'react';
import Heading from '../Heading';
import { TabContentProps } from '@/types/logged/users/tabContent';
import { TAB } from '@/constants/tab';
import TabContentBody from './TabContentBody';

function TabContent(props: TabContentProps) {
  const { users, title, type } = props;

  return (
    <section>
      <Heading type="h2" title={title} letterSpacing="tracking-[0px]" />
      <table className="w-full table-fixed  mt-[10px]">
        <thead>
          <tr className="border-b-['#E2E2E2'] border-b-[1px]  font-inter font-medium text-[12px] leading-[100%] tracking-[0px] uppercase text-gray_40">
            {type === '1' ? (
              <>
                <td className="w-1/5 py-[10px]">{TAB.CONTENT.firstname}</td>
                <td className="w-1/5 py-[10px]">{TAB.CONTENT.lastname}</td>
                <td className="w-1/5 py-[10px]">{TAB.CONTENT.email}</td>
                <td className="w-1/5 py-[10px]">{TAB.CONTENT.status}</td>
                <td className="w-1/5 py-[10px]">{TAB.CONTENT.options}</td>
              </>
            ) : type === '2' ? (
              <>
                <td className="w-1/6 py-[10px]">{TAB.CONTENT.firstname}</td>
                <td className="w-1/6 py-[10px]">{TAB.CONTENT.lastname}</td>
                <td className="w-1/6 py-[10px]">{TAB.CONTENT.email}</td>
                <td className="w-1/6 py-[10px]">{TAB.CONTENT.status}</td>
                <td className="w-1/6 py-[10px]">{TAB.CONTENT.municipality}</td>
                <td className="w-1/6 py-[10px]">{TAB.CONTENT.options}</td>
              </>
            ) : (
              <>
                <td className="w-1/6 py-[10px]">{TAB.CONTENT.company_name}</td>
                <td className="w-1/6 py-[10px]">{TAB.CONTENT.vat_number}</td>
                <td className="w-1/6 py-[10px]">{TAB.CONTENT.email}</td>
                <td className="w-1/6 py-[10px]">{TAB.CONTENT.status}</td>
                <td className="w-1/6 py-[10px]">{TAB.CONTENT.municipality}</td>
                <td className="w-1/6 py-[10px]">{TAB.CONTENT.options}</td>
              </>
            )}
          </tr>
        </thead>
        <tbody>
          {users &&
            type === '1' &&
            users.map((item, i) => (
              <TabContentBody
                key={i}
                type="1"
                firstname={item.firstname || ''}
                lastname={item.lastname || ''}
                email={item.email}
                status={item.status}
                buttonText={TAB.BUTTON}
              />
            ))}
          {users &&
            type === '2' &&
            users.map((item, i) => (
              <TabContentBody
                key={i}
                type="2"
                firstname={item.firstname || ''}
                lastname={item.lastname || ''}
                email={item.email}
                status={item.status}
                municipality_id={item.municipality_id}
                buttonText={TAB.BUTTON}
              />
            ))}
          {users &&
            type === '3' &&
            users.map((item, i) => (
              <TabContentBody
                key={i}
                type="3"
                firstname={item.firstname || ''}
                lastname={item.lastname || ''}
                email={item.email}
                status={item.status}
                buttonText={TAB.BUTTON}
              />
            ))}
        </tbody>
      </table>
    </section>
  );
}

export default TabContent;
