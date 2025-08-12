import { Button, Col, Form, Input, message, Row } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { postClientRegister } from "../../components/services/Client/authService";
import { messageSuccess } from "../../components/UI/message";
function RegisterClient(){
  const navigate = useNavigate();
  const [api, contextHolder] = message.useMessage();

  const handleBack = () =>{
    navigate("/")
  }
  const handleRegister = async (values) =>{
    try {
      const result = await postClientRegister(values);
      console.log(result);
      if(result.code === 200){
        messageSuccess(api, result.message)
        setTimeout(() => {
          navigate("/login")
        }, 1500)
      }
    } catch (error) {
      
    }
    console.log(values);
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
              <h1 style={{ color: "white" }}>Đăng ký</h1>
            </div>

            <Form
              name="basic"
              layout="vertical"
              autoComplete="on"
              onFinish={handleRegister}
              
            >
              <Form.Item
                label={<span style={{ color: "white" }}>Họ và tên</span>}
                name="fullName"
                rules={[{ required: true, message: "Vui lòng nhập họ và tên" }]}
              >
                <Input type="text" />
              </Form.Item>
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
              <Form.Item style={{ textAlign: "right" }}>
                <Link to="/login" style={{ color: "white", fontWeight: "500" }}>
                  Đăng nhập <FaArrowRight />
                </Link>
              </Form.Item>
            </Form>
          </Col>
        </Row>
      </div>
    </>
  )
}
export default RegisterClient;