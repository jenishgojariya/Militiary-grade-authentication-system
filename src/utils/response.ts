export const response = (data: any, message: string, success = false) => {
  return {
    data,
    message,
    success,
  };
};
