import { get, patch, post, remove } from "../../utils/request"

export const getAllListProduct = async (fillterKey = "", fillterValue = "", sortKey="", sortValue="") => {
  const result = await get(`admin/product/?sortKey=${sortKey}&sortValue=${sortValue}&fillterKey=${fillterKey}&fillterValue=${fillterValue}`);
  return result
}
export const getInfoProduct = async (id) => {
  const result = await get(`admin/product/${id}`);
  return result
}

export const createProduct = async (data) => {
  const result = await post("admin/product/create", data);
  return result;
}
export const updateProduct = async (id, data) => {
  const result = await patch(`admin/product/edit/${id}`, data);
  return result;
}

export const deleteProduct = async (id) => {
  const result = await remove(`admin/product/delete/${id}`);
  return result;
}
