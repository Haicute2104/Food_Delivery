import { Button, Popconfirm } from "antd"
import { deleteRole } from "../../../components/services/Admin/roleService";

function DeleteRole({record, onMessage}){
  const popConfirmCancel = () => {

  }

  const popConfirmOki = async (values) => {
    const id = values._id;
    const result = await deleteRole(id);
    if(result.code === 200){
      onMessage(result.message);
    }
  }

  return(
    <>
      <Popconfirm 
      title="Bạn có muốn xóa chức vụ này"
      onCancel={popConfirmCancel}
      onConfirm={() => popConfirmOki(record)}
      okText="Xác nhận"
      cancelText="Hủy"
      >
        <Button danger type="primary">Xóa</Button>
      </Popconfirm>
    </>
  )
}
export default DeleteRole