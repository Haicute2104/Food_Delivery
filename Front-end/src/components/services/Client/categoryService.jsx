import { get, patch, post, remove } from "../../utils/request"

export const getAllCategory = async () => {
  const result = await get("/admin/category");
  return result
}
export const getDetailCategory = async (id) => {
  const result = await get(`/admin/category/detail/${id}`);
  return result
}
export const createCategory = async (data) => {
  const result = await post("/admin/category/create", data);
  return result
}
export const editCategory = async (id, data) => {
  const result = await patch(`/admin/category/edit/${id}`, data);
  return result
}
export const deleteCategory = async (id) => {
  const result = await remove(`/admin/category/delete/${id}`);
  return result
}