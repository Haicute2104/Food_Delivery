import { get, post } from "../../utils/request"

export const getInfoUser = async () =>{
  const result = await get(`/user/detail`);
  return result;
}
export const postClientRegister = async (data) =>{
  const result = await post(`/user/register`, data);
  return result;
}
export const postClientLogin = async (data) =>{
  const result = await post(`/user/login`, data);
  return result;
}
export const getClientLogout = async () =>{
  const result = await get(`/user/logout`);
  return result;
}

export const postClientForgotPassword = async (data) =>{
  const result = await post(`/user/password/forgot`, data);
  return result;
}
export const postClientOtpPassword = async (data) =>{
  const result = await post(`/user/password/otp`, data);
  return result;
}
export const postClientResetPassword = async (data) =>{
  const result = await post(`/user/password/reset`, data);
  return result;
}