import { Navigate, Outlet } from "react-router-dom";

function PrivateRoutes() {
  const token = localStorage.getItem("tokenUser");
  const role = localStorage.getItem("role");
  if(role === "admin"){
    return token ?( <Outlet />) : (<Navigate to="/admin/login" />);
  };
  return <Navigate to="/admin/login" />

}

export default PrivateRoutes;
