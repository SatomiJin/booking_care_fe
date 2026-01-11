import HeaderPcComponent from "../components/HeaderComponent/PC/HeaderPcComponent";

type DefaultLayoutProps = {
  children: React.ReactNode;
};

const DefaultLayout = ({ children }: DefaultLayoutProps) => {
  return <div className="default-layout_container">
    <div className="default-layout_header">
        <HeaderPcComponent />
    </div>
    <div className="default-layout_content">{children}</div>
    <div className="default-layout_footer"></div>
  </div>;
}

export default DefaultLayout;