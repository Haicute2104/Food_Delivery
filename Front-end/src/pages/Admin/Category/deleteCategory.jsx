import { Button, Popconfirm } from "antd";
import { deleteCategory } from "../../../components/services/Client/categoryService";

function DeteteCategory({record, onMessage}){
  const handleDelete = async (id) => {
    const result = await deleteCategory(id);
    if(result.code === 200){
      onMessage(result.message)
    }
    
  }
  const cancel = () => {

  }
  return(
    <>
      <Popconfirm
        title="Bạn muốn xóa danh mục này???"
        onConfirm={() => handleDelete(record._id)}
        onCancel={cancel}
        okText="Yes"
        cancelText="No"
      >
        <Button type="primary" danger>Xóa</Button>
      </Popconfirm>
    </>
  )
}
export default DeteteCategory;