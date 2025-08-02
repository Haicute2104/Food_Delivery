import {assets} from "../../assets/assets";
import {Link, NavLink} from "react-router-dom";
import "./header.css";
import {Button} from "antd";


function Header(){
  return(
    <>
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
              <Link to={"/login"} style={{ border: "1px solid #fff" }}>
                <Button>Đăng nhập</Button>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
export default Header;