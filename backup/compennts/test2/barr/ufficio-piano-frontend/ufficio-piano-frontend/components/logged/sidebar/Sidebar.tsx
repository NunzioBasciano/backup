'use client';
import PortaleGepiImage from '../../images/PortaleGepiImage';
import MenuLinks from './MenuLinks';
import {
  adminArray,
  cooperativeArray,
  operatorArray,
} from '@/constants/sidebar/adminArray';
import SettingsImage from '../../../public/sidebar/settings.svg';
import LogoutImage from '../../../public/sidebar/logout.svg';
import { SIDEBAR } from '@/constants/sidebar/sidebar';
import { signOut } from 'next-auth/react';
import { useSession } from 'next-auth/react';
import UserRender from './UserRender';
import { useFetchDomains } from '@/helpers/domains';

function Sidebar() {
  const { data: session, status } = useSession();
  const param = 'municipality';
  const {
    data: municipality,
    isFetching,
    refetch,
  } = useFetchDomains({ param });
  const levelId = session?.user.user_data.level_id;

  const admin = levelId === 1;
  const operator = levelId === 2;
  const firstname = session?.user.user_data.firstname
    ? session?.user.user_data.firstname
    : '';
  const lastname = session?.user.user_data.firstname
    ? session?.user.user_data.lastname
    : '';

  const userName = firstname + ' ' + lastname;
  const municipalityId = session?.user.user_data.municipality_id;
  const municipalityName = municipality?.find(
    (el) => el.id == municipalityId,
  )?.name;

  return (
    <aside className="bg-lavender_20 flex flex-col justify-between h-[100dvh] w-[220px] py-[20px] px-[20px]  fixed top-0 left-0 border-r-[1px] border-r-lavender_base">
      {/* CONTAINER USER/MENU*/}
      <div className="">
        {/* CONTAINER USER */}

        <UserRender
          level_id={levelId}
          name={userName}
          municipalityName={municipalityName}
        />

        {/* CONTAINER MENU */}
        <nav className="">
          <MenuLinks
            menuLinksArray={
              admin ? adminArray : operator ? operatorArray : cooperativeArray
            }
          />
        </nav>
      </div>

      <div className="flex flex-col gap-[30px]">
        <div className="w-full flex justify-center object-contain ">
          <PortaleGepiImage />
        </div>
        <nav className="">
          <ul className="list-none flex flex-col gap-[11px] text-gray-800 font-normal text-[14px] leading-[100%] tracking-[0px]">
            {/*  <li className="flex items-center gap-[8px] py-[6.5px] px-[8%]">
              <SettingsImage className="w-[18px] h-[18px] fill-gray-800" />
              {SIDEBAR.SETTINGS}
            </li> */}
            <li
              onClick={() => signOut()}
              className="flex items-center gap-[8px] py-[6.5px] px-[8%] hover:cursor-pointer"
            >
              <LogoutImage className="w-[18px] h-[18px] fill-gray-800" />
              {SIDEBAR.LOGOUT}
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
