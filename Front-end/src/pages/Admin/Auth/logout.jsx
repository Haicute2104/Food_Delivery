import { Button } from "antd";
import { logoutAdmin } from "../../../components/services/Admin/authService";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../../components/contexts/userContext";

function Logout() {
  const { logout } = useUser(); // gọi hàm logout từ context
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await logoutAdmin(); // gọi API (nếu cần)
    if (result.code === 200) {
      logout(); // xóa user/role/permissions + token trong context
      navigate("/admin/login"); // chuyển về trang đăng nhập
    }
  };

  return (
    <>
      <Button style={{ marginRight: "50px" }} onClick={handleLogout}>
        Đăng xuất
      </Button>
    </>
  );
}

export default Logout;
