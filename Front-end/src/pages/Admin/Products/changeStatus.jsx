import { Button, Tag } from "antd";
import { ChangeStatusProduct } from "../../../components/services/Admin/productService";

function ChangeStatus({text, record, onMessage }) {
  const handleChangeStatus = async (values) => {

    const id = values._id;
    console.log(id);
    const newStatus = values.status === "active" ? "inactive" : "active";

    console.log(newStatus);

    const result = await ChangeStatusProduct(id, newStatus);
    if (result.code === 200) {
      onMessage(result.message)
    }
  }
  return (
    <>
      <Button type="text" onClick={() => handleChangeStatus(record)}>
        <Tag color={text === "active" ? "green" : "red"}>{text}</Tag>
      </Button>
    </>
  )
}
export default ChangeStatus;