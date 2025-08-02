import { SpotifyOutlined } from "@ant-design/icons";
import { Button, Col, Form, Input, message, Row } from "antd";
import { loginAdmin } from "../../../components/services/Admin/authService";
import { messageSuccess } from "../../../components/UI/message";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../../components/contexts/userContext";

function LoginAdmin() {
  const [api, contextHolder] = message.useMessage();
  const navigate = useNavigate();
  const { login } = useUser(); // dùng hàm login từ context

  const handleLogin = async (values) => {
    const result = await loginAdmin(values);
    if (result.code === 200) {
      messageSuccess(api, result.message);

      // Lưu token vào localStorage
      const tokenUser = result.token;
      localStorage.setItem("tokenUser", tokenUser);

      // Cập nhật context (user, role, permissions)
      login(result.user, result.role);

      // Chuyển hướng
      navigate("/admin/dashboard");
    } else {
      api.error(result.message || "Đăng nhập thất bại");
    }
  };

  return (
    <>
      {contextHolder}
      <div className="login">
        <Row justify="center" align="middle" style={{ minHeight: "100vh" }}>
          <Col xs={22} sm={18} md={14} lg={10} xl={8}>
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <img
                src="https://t3.ftcdn.net/jpg/02/41/30/72/360_F_241307210_MjjaJC3SJy2zJZ6B7bKGMRsKQbdwRSze.jpg"
                style={{ width: "100px" }}
              />
              <h1 style={{ color: "black" }}>Đăng nhập</h1>
            </div>

            <Form
              name="basic"
              onFinish={handleLogin}
              layout="vertical"
              autoComplete="on"
            >
              <Form.Item
                label={<span>Email</span>}
                name="email"
                rules={[{ required: true, message: "Vui lòng nhập email" }]}
              >
                <Input type="email" />
              </Form.Item>

              <Form.Item
                label={<span>Mật khẩu</span>}
                name="password"
                rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
              >
                <Input.Password />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" block>
                  Đăng nhập
                </Button>
              </Form.Item>
            </Form>
          </Col>
        </Row>
      </div>
    </>
  );
}

export default LoginAdmin;
