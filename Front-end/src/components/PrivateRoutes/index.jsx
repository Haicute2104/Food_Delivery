import { Navigate, Outlet } from "react-router-dom";

function PrivateRoutes() {
  const token = localStorage.getItem("tokenUser");

  return token ?( <Outlet />) : (<Navigate to="/admin/login" />);
}

export default PrivateRoutes;
