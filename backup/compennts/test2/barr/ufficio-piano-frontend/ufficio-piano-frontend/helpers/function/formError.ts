export const formError = (error: any) => {
  const data = error?.response?.data;
  const errorObj = data.response;
  const firstField = Object.keys(data.response)[0];
  const message = errorObj[firstField][firstField];
  return message;
};
