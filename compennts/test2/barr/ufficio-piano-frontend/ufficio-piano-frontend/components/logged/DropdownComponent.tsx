import { Button, Dropdown, Space } from 'antd';
import React from 'react';
import { MoreOutlined } from '@ant-design/icons';

interface DropdownComponentProps {
  id: number;
  link: string;
  isRegistry?: boolean;
}
function DropdownComponent(props: DropdownComponentProps) {
  const { id, link, isRegistry } = props;
  return (
    <Dropdown
      menu={{
        items: [
          {
            key: '1',
            label: 'Dettaglio',
            onClick: () => {
              if (isRegistry) {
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
              } else {
                window.location.href = `/${link}/${id}`;
              }
            },
          },
          {
            key: '2',
            label: !isRegistry ? (
              <a href={`/${link}/${id}/edit`}>Modifica</a>
            ) : (
              <a href={`/${link}/${id}/edit`}>Modifica</a>
            ),
          },
        ],
      }}
      placement="bottomRight"
      className="border-none p-[6px] shadow-none bg-inherit !rounded-none "
    >
      <Button onClick={(e) => e.stopPropagation()}>
        <MoreOutlined />
      </Button>
    </Dropdown>
  );
}

export default DropdownComponent;
