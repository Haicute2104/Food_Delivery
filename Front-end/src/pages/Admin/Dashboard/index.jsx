import { useUser } from "../../../components/contexts/userContext";
import { useEffect, useState } from "react";
import { Button, Col, Form, Image, Input, Row, Spin, Typography, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import axios from "axios";
import { editInfoAdmin, getInfoAdmin } from "../../../components/services/Admin/accountService";
import { messageSuccess } from "../../../components/UI/message";

const { Title } = Typography;

function Dashboard() {
  const { user, role, login } = useUser();
  const [loading, setLoading] = useState(false);
  const [loadingButton, setLoadingButton] = useState(false);
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [reload, setIsReload] = useState(false);
  const [api, contextHolder] = message.useMessage();
  
  useEffect(() => {
    const fetchInfo = async () => {
      if (!user || !role) {
        setLoading(true);
        const result = await getInfoAdmin();
        if (result.code === 200) {
          login(result.user, result.role);
          form.setFieldsValue(result.user);
        }
        setLoading(false);
      } else {
        form.setFieldsValue(user);
      }
    };

    fetchInfo();
  }, [user, role, reload]);

  if (!user || !role || loading) {
    return (
      <div style={{ textAlign: "center", paddingTop: "100px" }}>
        <Spin tip="Đang tải thông tin..." size="large" />
      </div>
    );
  }

  const handleChangeInfo = async (values) => {
    try {
      setLoadingButton(true);
      const updatedData = { ...values };

      // Nếu có ảnh mới thì upload lên Cloudinary
      if (fileList.length > 0) {
        const file = fileList[0].originFileObj;
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", "ImagesFood");
        formData.append("cloud_name", "dvy8r50mr");

        const res = await axios.post("https://api.cloudinary.com/v1_1/dvy8r50mr/image/upload", formData);
        updatedData.thumbnail = res.data.secure_url;
      } else {
        updatedData.thumbnail = user.thumbnail; // giữ lại ảnh cũ nếu không upload mới
      }

      const id = user._id;
      const result = await editInfoAdmin(id, updatedData);
      if (result.code === 200) {
        setLoadingButton(false);
        messageSuccess(api, result.message);
        setIsReload(!reload);

        //reload lại dữ liệu
        const newInfoUser = await getInfoAdmin();
        if (newInfoUser.code === 200) {
          login(newInfoUser.user, newInfoUser.role);
          //Cập nhật lại form
          form.setFieldValue(newInfoUser.user);

        }
        setFileList([]);

      }

    } catch (err) {
      console.error(err);
      message.error("Lỗi khi cập nhật thông tin!");
    }
  };

  return (
    <>
      {contextHolder}
      <Title level={2}>Thông tin cá nhân</Title>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleChangeInfo}
        style={{ maxWidth: 700 }}
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="Họ và tên"
              name="fullName"
              rules={[{ required: true, message: "Vui lòng nhập họ và tên" }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, message: "Vui lòng nhập email" }]}
            >
              <Input />
            </Form.Item>

            <Form.Item label="Số điện thoại" name="phone">
              <Input />
            </Form.Item>

            <Form.Item label="Quyền">
              <Input value={role?.title} disabled />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item label="Ảnh đại diện">
              <Image
                width={150}
                src={
                  fileList.length > 0
                    ? URL.createObjectURL(fileList[0].originFileObj)
                    : user.thumbnail || "https://cbam.edu.vn/wp-content/uploads/2024/10/avatar-facebook-35.jpg"
                }
                alt="Avatar"
                style={{ borderRadius: "8px", border: "1px solid #ccc" }}
              />
            </Form.Item>

            <Upload
              name="image"
              listType="picture"
              maxCount={1}
              beforeUpload={() => false}
              fileList={fileList}
              onChange={({ fileList }) => setFileList(fileList)}
            >
              <Button icon={<UploadOutlined />}>Tải ảnh mới</Button>
            </Upload>
          </Col>
        </Row>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loadingButton}>
            Cập nhật
          </Button>
        </Form.Item>
      </Form>
    </>
  );
}

export default Dashboard;
