import { Outlet } from "react-router-dom";
import HeaderPcComponent from "../components/HeaderComponent/PC/HeaderPcComponent";
import MobileHeader from "../components/HeaderComponent/Mobile/MobileHeader";

const DefaultLayout = () => {
  return <div className="default-layout_container">
    <div className="default-layout_header" style={{ position: 'relative' }}>
      <HeaderPcComponent />
      <MobileHeader />
    </div>
    <div className="default-layout_content">
      <Outlet />
    </div>
    <div className="default-layout_footer"></div>
  </div>;
}

export default DefaultLayout;