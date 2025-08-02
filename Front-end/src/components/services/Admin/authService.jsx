import { get, patch, post } from "../../utils/request"

export const loginAdmin = async (data) => {
  const result = await post(`admin/auth/login`, data);
  return result;
}
export const logoutAdmin = async () => {
  const result = await get(`admin/auth/logout`);
  return result;
}
