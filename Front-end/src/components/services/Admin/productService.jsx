import { patch } from "../../utils/request"

export const ChangeStatusProduct = async(id, status) => {
  const result = await patch(`admin/product/change-status/${id}/${status}`);
  return result;
}