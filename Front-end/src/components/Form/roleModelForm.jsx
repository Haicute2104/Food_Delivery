import { Form, Input, Modal } from "antd";
import { useEffect } from "react";

function RoleModalForm({ 
  visible , //Hiển thị
  onCancel, //Nút cancel
  onSubmit, //Hàm gửi dữ liệu lên
  mode = "create", //Tên modal là gì có 2 tên mà edit mặc định là create
  initialData = {} // Giá trị mặc định
}) {
  const [form] = Form.useForm();

  //Dùng để render ra dữ liệu nếu form có tên là edit thì sẽ hiển thị dữ liệu
  useEffect(() => {
    if (visible) {
      if (mode === "edit") {
        form.setFieldsValue(initialData);
      } else {
        form.resetFields();
      }
    }
  }, [visible, mode, initialData, form]);

  //Sau khi submit ở form
  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      //đây sẽ chia ra logic submit  tùy vào mode form sẽ submit như nào (nghĩa là gửi data lên đâu)
      onSubmit( mode === "edit" ? initialData._id : null, values); // Gửi kèm id nếu là edit
      await form.resetFields();
    } catch (error) {
      console.log("Validate failed:", error);
    }
  };

  return (
    <Modal
      open={visible}
      title={mode === "edit" ? "Chỉnh sửa chức vụ" : "Thêm chức vụ"}
      onCancel={() => {
        form.resetFields();
        onCancel();
      }}
      onOk={handleOk}
      okText={mode === "edit" ? "Cập nhật" : "Thêm"}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="Tên chức vụ"
          name="title"
          rules={[{ required: true, message: "Vui lòng nhập tên chức vụ" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Mô tả chức vụ"
          name="description"
          rules={[{ required: true, message: "Vui lòng nhập mô tả chức vụ" }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default RoleModalForm;
