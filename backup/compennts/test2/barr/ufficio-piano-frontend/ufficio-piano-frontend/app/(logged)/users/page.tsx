'use client';
import Content from '@/components/logged/Content';
import CustomButton from '@/components/logged/CustomButton';
import Header from '@/components/logged/Header';
import ModalAdmin from '@/components/logged/users/ModalAdmin';
import ModalCooperative from '@/components/logged/users/ModalCooperative';
import ModalOperator from '@/components/logged/users/ModalOperator';
import Tab from '@/components/logged/users/Tab';
import TabContent from '@/components/logged/users/TabContent';
import WindowBox from '@/components/logged/WindowBox';
import { MODAL_ADMIN } from '@/constants/users/modalAdmin';
import { MODAL_COOPERATIVE } from '@/constants/users/modalCooperative';
import { MODAL_OPERATOR } from '@/constants/users/modalOperator';
import { USER } from '@/constants/users/users';
import { getUsers } from '@/helpers/user';
import { UserProps } from '@/types/user';
import { Modal, Tabs } from 'antd';
import { useEffect, useState } from 'react';

export default function UsersPage() {
  const [error, setError] = useState('');
  const [users, setUsers] = useState<UserProps[] | null>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeKey, setActiveKey] = useState('1');
  const [isActive, setIsActive] = useState({
    tab1: true,
    tab2: false,
    tab3: false,
  });
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const onChange = (key: string) => {
    setActiveKey(key);
    setIsActive({
      tab1: key === '1',
      tab2: key === '2',
      tab3: key === '3',
    });
  };
  useEffect(() => {
    const getData = async () => {
      const users: UserProps[] | null = await getUsers(setError);
      setUsers(users);
    };
    getData();
  }, []);

  const filteredUsersActive = (level_id: number) => {
    return (
      users?.filter((el) => el.level_id === level_id).length.toString() || ''
    );
  };
  const filteredUsers = (level_id: number) => {
    return users?.filter((el) => el.level_id === level_id);
  };

  return (
    <>
      <WindowBox>
        <Header title={USER.TITLE}>
          <CustomButton
            background="#271485"
            textColor="#F7F8FB"
            onCLick={showModal}
            textButton={USER.NEW_USER_BTN}
          />
        </Header>

        <Content>
          <Modal
            cancelText={USER.CANCEL_BTN}
            title={`Aggiungi nuovo utente - ${isActive.tab1 ? 'Admin' : isActive.tab2 ? 'Operatore Comunale' : 'Cooperativa'}`}
            open={isModalOpen}
            onOk={handleOk}
            onCancel={handleCancel}
          >
            {isModalOpen && isActive.tab1 ? (
              <ModalAdmin isOpen={handleCancel} />
            ) : isModalOpen && isActive.tab2 ? (
              <ModalOperator isOpen={handleCancel} />
            ) : (
              <ModalCooperative isOpen={handleCancel} />
            )}
          </Modal>
          <div id="users">
            <Tabs
              /* className="tabs-2" */
              id="users"
              onChange={onChange}
              activeKey={activeKey}
              defaultActiveKey="1"
              items={[
                {
                  label: (
                    <Tab
                      title={MODAL_ADMIN.TITLE}
                      isActive={isActive.tab1}
                      activeUsers={filteredUsersActive(1)}
                    />
                  ),
                  key: '1',
                  children: (
                    <TabContent
                      title="Admin"
                      users={filteredUsers(1)}
                      type={'1'}
                    />
                  ),
                },
                {
                  label: (
                    <Tab
                      title={MODAL_OPERATOR.TITLE}
                      isActive={isActive.tab2}
                      activeUsers={filteredUsersActive(2)}
                    />
                  ),
                  key: '2',
                  children: (
                    <TabContent
                      title="Operatore Comunale"
                      users={filteredUsers(2)}
                      type={'2'}
                    />
                  ),
                },
                {
                  label: (
                    <Tab
                      title={MODAL_COOPERATIVE.TITLE}
                      isActive={isActive.tab3}
                      activeUsers={filteredUsersActive(3)}
                    />
                  ),
                  key: '3',
                  children: (
                    <TabContent
                      title="Cooperativa"
                      users={filteredUsers(3)}
                      type={'3'}
                    />
                  ),
                },
              ]}
            />
          </div>
        </Content>
      </WindowBox>
    </>
  );
}
