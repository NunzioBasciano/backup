'use client';
import React, { useEffect, useState } from 'react';
import FormAdd from '../users/FormAdd';
import FormInputBox from '../FormInputBox';
import { Select } from 'antd';
import CustomButton from '../CustomButton';
import { FormNewServiceProps } from '@/types/logged/services-page/formNewServiceProps';
import { categoriesArray } from '@/constants/services-page/categoriesArray';
import { ModalNewServiceProps } from '@/types/logged/services-page/modalNewServiceProps';
import { SERVICE_PAGE } from '@/constants/services-page/service-page';
import { getService, patchService, postService } from '@/helpers/services';
import { useToast } from '@/context/ToastProvider';

function ModalNewService(props: ModalNewServiceProps) {
  const { isOpen, id } = props;
  const { showToast } = useToast();
  const [formNewService, setFormNewService] = useState<FormNewServiceProps>({
    services_cat_id: 1,
    code: '',
    descr: '',
  });

  const [errorMessage, setErrorMessage] = useState({
    code: {
      code: '',
    },
    descr: {
      descr: '',
    },
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage({
      code: {
        code: '',
      },
      descr: {
        descr: '',
      },
    });
    setFormNewService({
      ...formNewService,
      [event.target.name]: event.target.value,
    });
  };
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      let response;
      if (id !== undefined) {
        response = await patchService(id, formNewService, setErrorMessage);
      } else {
        response = await postService(formNewService, setErrorMessage);
      }

      if (response?.status === 200) {
        showToast('success', response.data.response);
        isOpen(false);
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    const getData = async () => {
      if (id !== undefined) {
        const service = await getService(id, setErrorMessage);
        if (service) {
          setFormNewService({
            services_cat_id: service[0].services_cat.id,
            code: service[0].code,
            descr: service[0].descr,
          });
        }
      }
    };
    getData();
  }, [id]);

  return (
    <FormAdd onSubmit={handleSubmit}>
      <FormInputBox
        title={SERVICE_PAGE.MODAL.body.category_label}
        width="w-full"
      >
        <Select
          value={formNewService.services_cat_id}
          dropdownStyle={{ borderRadius: '0px' }}
          className="h-[34px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
          style={{ width: '100%' }}
          onChange={(value) => {
            setFormNewService({ ...formNewService, services_cat_id: value });
          }}
          options={categoriesArray}
          aria-required
        />
      </FormInputBox>
      <FormInputBox
        dataValue={formNewService.code}
        onChange={handleChange}
        title={SERVICE_PAGE.MODAL.body.code_label}
        name={SERVICE_PAGE.MODAL.body.code_data}
        placeHolder={SERVICE_PAGE.MODAL.body.code_placeholder}
        width="w-full"
        errorMessage={errorMessage.code.code}
      />
      <FormInputBox
        dataValue={formNewService.descr}
        onChange={handleChange}
        title={SERVICE_PAGE.MODAL.body.descr_label}
        name={SERVICE_PAGE.MODAL.body.descr_data}
        placeHolder={SERVICE_PAGE.MODAL.body.descr_placeholder}
        width="w-full"
        errorMessage={errorMessage.descr.descr}
      />

      <div className="flex mt-[20px] justify-between">
        <CustomButton
          background="white"
          textColor="#271485"
          border="#271485"
          onCLick={() => {
            isOpen(false);
            setFormNewService({
              services_cat_id: 1,
              code: '',
              descr: '',
            });
            setErrorMessage({
              code: {
                code: '',
              },
              descr: {
                descr: '',
              },
            });
          }}
          textButton={SERVICE_PAGE.MODAL.button_canel}
        />
        <CustomButton
          background="#271485"
          textColor="#F7F8FB"
          textButton={SERVICE_PAGE.MODAL.button_confirm}
          htmlType={'submit'}
          loading={isLoading}
        />
      </div>
    </FormAdd>
  );
}

export default ModalNewService;
