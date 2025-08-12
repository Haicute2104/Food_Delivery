import { Button, Col, Form, Input, message, Row } from "antd";
import { useNavigate } from "react-router-dom";
import { postClientForgotPassword } from "../../../components/services/Client/authService";
import {  messageSuccess, messageWarning } from "../../../components/UI/message";

function ForgotPassword(){
  const navigate = useNavigate();
  const [api, contextHolder] = message.useMessage();

  const handleBack = () =>{
    navigate("/")
  }

  const handleForgotPassword = async (values) => {
    const result = await postClientForgotPassword(values);
    if(result.code === 200){
      navigate("/password/otp", { state: { email: values.email } });
      messageSuccess(api, result.message)
    }
    else{
      messageWarning(api, result.message)
    }

  }
  return(
    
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
              <h1 style={{ color: "white" }}>Quên mật khẩu</h1>
            </div>

            <Form
              name="basic"
              layout="vertical"
              autoComplete="on"
              onFinish={handleForgotPassword}
            >
              <Form.Item
                label={<span style={{ color: "white" }}>Email</span>}
                name="email"
                rules={[{ required: true, message: "Vui lòng nhập email" }]}
              >
                <Input type="email" />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" block>
                  Quên mật khẩu
                </Button>
              </Form.Item>

            </Form>
          </Col>
        </Row>
      </div>
    </>
  )
}
export default ForgotPassword;