import axiosAuth from '@/lib/axiosAuth';
import { DefaultProps } from '@/types/logged/registry/defaultProps';

export const getProfessional =
  async () /*   setErrorMessage: Dispatch<SetStateAction<string>>,
   */ : Promise<DefaultProps[] | null> => {
    try {
      let response;
      {
        response = await axiosAuth(`domains/professional`, {
          method: 'GET',
        });
      }

      if (response?.data.success) {
        if (response.status === 200) {
          return response.data.response;
        }
      }
    } catch (error) {
      /*  setErrorMessage(handleError(error)); */
    }

    return null;
  };
