import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button, Col, Form, Input, message, Row } from "antd";
import { messageError, messageSuccess, messageWarning } from "../../../components/UI/message";
import { postClientResetPassword } from "../../../components/services/Client/authService";

function ResetPassword() {
  const location = useLocation();
  const messageLocation = location.state?.message;
  const [api, contextHolder] = message.useMessage();
  const navigate = useNavigate();
  const token = localStorage.getItem("tokenUser");


  useEffect(() => {
    if (messageLocation) {
      messageSuccess(api, messageLocation)
    }
  }, [messageLocation])
  const handleResetPassword = async (values) => {
    const result = await postClientResetPassword(values);
    if(result.code === 200){
      messageSuccess(api, result.message);
      navigate("/")
    }
    else{
      messageError(api, result.message)
    }
  }
  const handleBack = () => {
    navigate("/")
  }
  return (
    <>
      {token ? (
        <>
          {contextHolder}
          <Button onClick={handleBack} style={{ margin: "20px", position: "absolute", zIndex: "100" }}> Trở về</Button>
          <div className="login" style={{
            backgroundImage: "url('https://www.baltana.com/files/wallpapers-16/Shrimp-Food-Best-HD-4K-Wallpaper-42072.jpg')",
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            position: "relative"
          }}>
            <Row justify="center" align="middle" style={{ minHeight: "100vh" }}>
              <Col xs={22} sm={18} md={14} lg={10} xl={8}>
                <div style={{ textAlign: "center", marginBottom: "20px" }}>
                  <img
                    src="https://t3.ftcdn.net/jpg/02/41/30/72/360_F_241307210_MjjaJC3SJy2zJZ6B7bKGMRsKQbdwRSze.jpg"
                    style={{ width: "100px" }}
                  />
                  <h1 style={{ color: "white" }}>Mật khẩu mới</h1>
                </div>

                <Form
                  name="basic"
                  layout="vertical"
                  autoComplete="on"
                  onFinish={handleResetPassword}
                >
                  <Form.Item
                    label={<span style={{ color: "white" }}>Nhập mật khẩu mới</span>}
                    name="password"
                    rules={[{ required: true, message: "Vui lòng nhập nhập mật khẩu mới" }]}
                  >
                    <Input.Password />
                  </Form.Item>

                  <Form.Item>
                    <Button type="primary" htmlType="submit" block>
                      Reset mật khẩu
                    </Button>
                  </Form.Item>

                </Form>
              </Col>
            </Row>
          </div>
        </>

      ) : (
        <><span>Lỗi 404</span></>
      )}

    </>
  )
}
export default ResetPassword;