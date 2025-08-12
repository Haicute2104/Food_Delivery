import { assets } from "../../assets/assets";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./header.css";
import { Button, Dropdown, Menu, message, Select } from "antd";
import { IoPersonCircleSharp } from "react-icons/io5";
import { useClient } from "../../components/contexts/ClientContext";
import { messageSuccess } from "../../components/UI/message";
import { useGlobal } from "../../components/contexts/globalContext";


function Header() {
  const token = localStorage.getItem("tokenUser");
  const {logout} = useClient();
  const [api, contextHolder] = message.useMessage();
  const navigate = useNavigate();
  const {triggerReload} = useGlobal();
  
  const handleLogout = async () => {
    logout();
    messageSuccess(api, "Đăng xuất thành công");
    navigate("/");
    triggerReload()
  }

  const menu = (
    <Menu>
      <Menu.Item key="info">
        <Link to="/info">Thông tin cá nhân</Link>
      </Menu.Item>
      <Menu.Item key="logout" onClick={handleLogout}>
        Đăng xuất
      </Menu.Item>
    </Menu>
  );


  return (
    <>
      {contextHolder}
      <div className="header">
        <div className="inner-logo">
          <img src={assets.logo} alt="" />
        </div>
        <div className="inner-menu">
          <ul>
            <li>
              <NavLink to={"/"}>home</NavLink>
            </li>
            <li>
              <NavLink to={"/products"}>products</NavLink>
            </li>
            <li>
              <NavLink to={"/about"}>about</NavLink>
            </li>
            <li>
              <NavLink to={"/contact"}>contact</NavLink>
            </li>
          </ul>
        </div>
        <div className="inner-mini">
          <ul>
            <li>
              <Link to={"/search"}>
                <img src={assets.search_icon} alt="" />
              </Link>
            </li>
            <li>
              <Link to={"/cart"}>
                <img src={assets.bag_icon} alt="" />
              </Link>
            </li>
            <li>
              {token ? (
                <Dropdown overlay={menu} placement="bottomRight" trigger={['click']}>
                  <div style={{ cursor: 'pointer' }}>
                    <IoPersonCircleSharp size={30} />
                  </div>
                </Dropdown>
              ) : (
                <Link to={"/login"} style={{}}>
                  <Button>Đăng nhập</Button>
                </Link>
              )}

            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
export default Header;