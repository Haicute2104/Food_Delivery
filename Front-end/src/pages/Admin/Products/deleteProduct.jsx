import { Button, Popconfirm } from "antd";
import { deleteProduct } from "../../../components/services/Client/productService";

function DeleteProduct({record, onMessage}) {
  const handleDelete = async (id) => {
    const result = await deleteProduct(id);
    if (result.code === 200) {
      onMessage(result.message);
    }
    console.log(id);
  }

  const cancel = () => {

  }

  return (
    <>
      <Popconfirm
        title="Bạn muốn xóa sản phẩm này???"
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

export default DeleteProduct;