import { UploadOutlined } from "@ant-design/icons";
import { Button, Form, Image, Input, Modal, Upload } from "antd";
import { useEffect } from "react";

function CategoryModalForm(
  { visible, //Hiển thị
    onCancel, //Nút cancel
    onSubmit, //Hàm gửi dữ liệu lên
    mode = "create", //Tên modal là gì có 2 tên mà edit mặc định là create
    initialData = {} // Giá trị mặc định
  }
) {

  const [form] = Form.useForm();
  useEffect(() => {
  if (visible) {
    if (mode === "edit") {
      const initial = {
        ...initialData,
        image: initialData.image
          ? [
              {
                uid: "-1",
                name: "image.png",
                status: "done",
                url: initialData.image,
              },
            ]
          : [],
      };
      form.setFieldsValue(initial);
    } else {
      form.resetFields();
    }
  }
}, [visible, mode, initialData, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      //đây sẽ chia ra logic submit  tùy vào mode form sẽ submit như nào (nghĩa là gửi data lên đâu)
      onSubmit(mode === "edit" ? initialData._id : null, values); // Gửi kèm id nếu là edit
      form.resetFields();
    } catch (error) {
      console.log("Validate failed:", error);
    }
  };

  return (
    <>
      <Modal
        title={mode === "edit" ? "Chỉnh sửa danh mục sản phẩm" : "Thêm danh mục sản phẩm"}
        open={visible}
        onOk={handleOk}
        onCancel={() => {
          form.resetFields();
          onCancel();
        }}
        okText={mode === "edit" ? "Cập nhật" : "Thêm"}
        cancelText="Hủy"
      >

        <Form layout="vertical" form={form}>
          <Form.Item
            label="Tên danh mục"
            name="name"
            rules={[{ required: true, message: "Vui lòng nhập tên danh mục" }]}>
            <Input />
          </Form.Item>
          <Form.Item
            label="Mô tả danh mục"
            name="description"
            rules={[{ required: true, message: "Vui lòng nhập tên danh mục" }]}>
            <Input />
          </Form.Item>
          <Form.Item
            label="Ảnh"
            name="image"
            valuePropName="fileList"
            getValueFromEvent={(e) => Array.isArray(e) ? e : e?.fileList || []}
          >
            <Upload
              name="image"
              listType="picture"
              maxCount={1}
              multiple={false}
              beforeUpload={() => false}
            >
              <Button icon={<UploadOutlined />}>Tải ảnh lên</Button>
            </Upload>
          </Form.Item>


        </Form>
      </Modal>
    </>
  )
}
export default CategoryModalForm;