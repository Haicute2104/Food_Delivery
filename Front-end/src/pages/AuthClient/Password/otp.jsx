import { Button, Col, Form, Input, message, Row } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { postClientForgotPassword, postClientOtpPassword } from "../../../components/services/Client/authService";
import { messageSuccess, messageWarning } from "../../../components/UI/message";
import { useEffect } from "react";
import { useClient } from "../../../components/contexts/ClientContext";

function OTPPassword() {
  const navigate = useNavigate();
  const [api, contextHolder] = message.useMessage();
  const [form] = Form.useForm();
  const {login} = useClient();

  const location = useLocation();
  const email = location.state?.email;

  useEffect(() => {
    if(email){
      form.setFieldsValue({email})
    }
    else{
      navigate("/password/forgot");
    }
  }, [email])

  const handleBack = () => {
    navigate("/")
  }

  const handleOTPPassword = async (values) => {
    const result = await postClientOtpPassword(values);
    if(result.code === 200){
      console.log(result.token);
      localStorage.setItem("tokenUser", result.token);
      login(result.user);
      navigate("/password/reset", {
        state: {
          message: result.message
        }
      })
    }
    else{
      messageWarning(api, result.message);
    }
   
  }
  return (
    <>
      {contextHolder}
      <Button onClick={handleBack} style={{ margin: "20px", position: "absolute", zIndex: "100" }}> Trở về</Button>
      <div className="login" style={{
        backgroundImage: "url('https://wallpapers.com/images/hd/food-4k-1pf6px6ryqfjtnyr.jpg')",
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
              <h1 style={{ color: "white" }}>Mã xác nhận</h1>
            </div>

            <Form
              name="basic"
              layout="vertical"
              autoComplete="on"
              onFinish={handleOTPPassword}
              form={form}
            >
              <Form.Item
                label={<span style={{ color: "white" }}>Email</span>}
                name="email"
                rules={[{ required: true, message: "Vui lòng nhập email" }]}
              >
                <Input type="email" readOnly/>
              </Form.Item>
              <Form.Item
                label={<span style={{ color: "white" }}>OTP</span>}
                name="otp"
                rules={[{ required: true, message: "Vui lòng nhập email" }]}
              >
                <Input.OTP length={8}/>
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" block>
                  Xác nhận
                </Button>
              </Form.Item>

            </Form>
          </Col>
        </Row>
      </div>
    </>
  )
}
export default OTPPassword;