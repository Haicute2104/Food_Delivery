import { Form, Input, Modal, Select } from "antd"
import { useEffect } from "react";

function AccountModalForm(
  { visible, //Hiển thị
    onCancel, //Nút cancel
    onSubmit, //Hàm gửi dữ liệu lên
    mode = "create", //Tên modal là gì có 2 tên mà edit mặc định là create
    initialData = {}, // Giá trị mặc định
    roles
  }
) {
  const [form] = Form.useForm();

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
      let values;
      if(mode === "edit"){
        values = await form.getFieldValue();
      }
      else{
        values = await form.validateFields();
      }
      //đây sẽ chia ra logic submit  tùy vào mode form sẽ submit như nào (nghĩa là gửi data lên đâu)
      onSubmit(mode === "edit" ? initialData._id : null, values); // Gửi kèm id nếu là edit
      await form.resetFields();
    } catch (error) {
      console.log("Validate failed:", error);
    }
  };
  return (
    <>
      <Modal
        title={mode === "edit" ? ("Chỉnh sửa tài khoản") : ("Thêm tài khoản")}
        onOk={handleOk}
        onCancel={() => {
          onCancel();
          form.resetFields();
        }}
        okText={mode === "edit" ? ("Cập nhật") : ("Thêm tài khoản")}
        cancelText="Hủy"
        open={visible}>
        <Form layout="vertical" form={form}>
          <Form.Item
            label="Tên nhân viên"
            name="fullName"
            rules={[{ required: true, message: 'Vui lòng tên nhân viên' }]}>
            <Input />
          </Form.Item>
          <Form.Item
            label="Tên tài khoản (email)"
            name="email"
            rules={mode === "create" ? [{ required: true, message: 'Vui lòng email' }] : []}>
            <Input />
          </Form.Item>
          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item
            label="Số điện thoại"
            name="phone"
            rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}>
            <Input />
          </Form.Item>
          <Form.Item
            label="Chức vụ"
            name="role_id"
            rules={[{ required: true, message: 'Vui lòng chọn chức vụ' }]}>
            <Select>
              {roles.map((item) => (
                <Select.Option key={item._id} value={item._id}>
                  {item.title}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </>
  )
}
export default AccountModalForm