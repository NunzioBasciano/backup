import { PaginationComponentProps } from '@/types/logged/paginationComponentProps';
import { Pagination } from 'antd';
import React from 'react';
import ArrowLeftImage from '../../public/arrow_left_alt.svg';
import ArrowRightImage from '../../public/arrow_right_alt.svg';
import { EllipsisOutlined } from '@ant-design/icons';

function PaginationComponent(props: PaginationComponentProps) {
  const { setPage, totalPage } = props;
  return (
    <Pagination
      onChange={(e) => {
        setPage(e);
      }}
      pageSize={1}
      align="end"
      defaultCurrent={1}
      total={totalPage}
      itemRender={(page, type, originalElement) => {
        if (type === 'jump-prev' || type === 'jump-next') {
          return (
            <a className="custom-ellipsis flex mt-[8px]">
              <EllipsisOutlined className="w-[11.25px] h-[8.48px] fill-gray_100" />
            </a>
          );
        }
        if (type === 'prev') {
          return (
            <a className="custom-arrow">
              <ArrowLeftImage className="w-[11.25px] h-[8.48px] fill-gray_100" />
            </a>
          );
        }
        if (type === 'next') {
          return (
            <a className="custom-arrow">
              <ArrowRightImage className="w-[11.25px] h-[8.48px] fill-gray_100" />
            </a>
          );
        }
        return originalElement;
      }}
    />
  );
}

export default PaginationComponent;
