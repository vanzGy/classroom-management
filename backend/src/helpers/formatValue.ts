export const formatContactNumber = (value: string) => {
  return value.trim().replace(/[\s-]/g, "");
};

export const formatEmail = (value: string) => {
  return value.toLocaleLowerCase();
};
