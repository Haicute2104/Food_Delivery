import { get, patch, post, remove } from "../../utils/request";

export const editInfoAdmin = async (id, data) => {
  const result = await patch(`admin/account/edit/${id}`, data);
  return result;
}

export const getInfoAdmin = async () => {
  const result = await get(`admin/account/detail`);
  return result;
}
export const getAllAccount = async () => {
  const result = await get(`admin/account`);
  return result;
}
export const createAccount = async (data) => {
  const result = await post(`admin/account/create`, data);
  return result;
}
export const deleteAccount = async (id) => {
  const result = await remove(`admin/account/delete/${id}`);
  return result;
}
