import { get, patch, post, remove } from "../../utils/request"

export const getAllRoles = async () => {
  const result = await get(`admin/roles`);
  return result;
}

export const deleteRole = async (id) => {
  const result = await remove(`admin/roles/delete/${id}`);
  return result;
}

export const createRole = async(data) => {
  const result = await post(`admin/roles/create`, data);
  return result;
}

export const editRole = async(id, data) => {
  const result = await patch(`admin/roles/edit/${id}`, data);
  return result;
}

export const permissionRole = async(data) => {
  const result = await patch(`admin/roles/permission`, data);
  return result;
}

