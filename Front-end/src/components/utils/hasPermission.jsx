export const hasPermission = (permissions = [], action) => {
  return permissions.includes(action);
};