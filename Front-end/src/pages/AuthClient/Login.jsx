import { Button, Col, Form, Input, message, Row } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { postClientLogin } from "../../components/services/Client/authService";
import { useClient } from "../../components/contexts/ClientContext";
import { messageError, messageSuccess } from "../../components/UI/message";
import { FaArrowLeft } from "react-icons/fa6";


function LoginClient() {
  const navigate = useNavigate();
  const {login} = useClient();
  const [api, contextHolder] = message.useMessage();

  const handleLogin = async (values) =>{
    try {
      const result = await postClientLogin(values);
      if(result.code === 200){
        localStorage.setItem("tokenUser", result.token);
        login(result.user);
        messageSuccess(api, result.message)
        setTimeout(() => {
          navigate("/")
        }, 1500)
      }
      else{
        messageError(api, result.message);
      }
    } catch (error) {
      
    }
  }
  const handleBack = () =>{
    navigate("/")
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
              <h1 style={{ color: "white" }}>Đăng nhập</h1>
            </div>

            <Form
              name="basic"
              layout="vertical"
              autoComplete="on"
              onFinish={handleLogin}
            >
              <Form.Item
                label={<span style={{ color: "white" }}>Email</span>}
                name="email"
                rules={[{ required: true, message: "Vui lòng nhập email" }]}
              >
                <Input type="email" />
              </Form.Item>

              <Form.Item
                label={<span style={{ color: "white" }}>Mật khẩu</span>}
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
              <div style={{ display:"flex", justifyContent:"space-between"}}>
                 <Link to="/password/forgot" style={{ color: "white", fontWeight: "500" }}>
                  <FaArrowLeft />Quên mật khẩu
                </Link>
                <Link to="/register" style={{ color: "white", fontWeight: "500" }}>
                  Đăng ký <FaArrowRight />
                </Link>
              </div>
            </Form>
          </Col>
        </Row>
      </div>
    </>
  )
}
export default LoginClient;