import { Outlet } from "react-router-dom";
import Header from "./header";
import Footerr from "./footer";

function LayoutDefaultClient(){
  return(
    <>
      <Header/>
      <Outlet/>
      <Footerr/>
    </>
  )
}
export default LayoutDefaultClient;