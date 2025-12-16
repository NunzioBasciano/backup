export const handleError = (error: any) => {
  const status = error?.response?.status;
  const data = error?.response?.data;

  if (!status || !data) {
    return 'Unexpected error: An error occurred';
  }
  switch (status) {
    case 400:
      if (data.response.code && data.response.descr) {
        return data.response;
      } else if (data.response?.code?.code) {
        return data.response.code.code;
      } else if (data.response.general) {
        return data.response.general;
      } else {
        return data.response;
      }

    case 401:
      return data.response || data.message || 'Unauthorized';

    case 404:
      return data.response || 'Not found';

    default:
      return 'Unexpected error: An error occurred';
  }
};
