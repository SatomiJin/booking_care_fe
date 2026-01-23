import "./HeaderPcComponent.scss";
import { Layout, Row, Col, Grid, Menu } from "antd";
import type { MenuProps } from "antd";
import { useState } from "react";
// import { languageOptions } from "../../../language/i18n/languageOptions";
// import { GlobalOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const HeaderPcComponent = () => {
  const { Header } = Layout;
  const { t } = useTranslation();
  const navigate = useNavigate();
  const menuitems = [
    {
      key: "specialists",
      label: t("header.specialist"),
      subLabel: t("header.sub-text-specialist"),
    },
    {
      key: "hospital",
      label: t("header.hospital"),
      subLabel: t("header.sub-text-hospital"),
    },
    {
      key: "doctor",
      label: t("header.doctor"),
      subLabel: t("header.sub-text-doctor"),
    },
    {
      key: "package",
      label: t("header.package"),
      subLabel: t("header.sub-text-package"),
    },
  ];

  //dropdown menu
  const items: MenuProps["items"] = menuitems.map(
    ({ subLabel, ...rest }) => rest
  );

  const menuNavigation = (
    items?: Array<{ label: string; subLabel: string }>
  ) => {
    return (
      items &&
      items.map((item) => {
        return (
          <div className="menu_item">
            <div className="menu_item_label">{item.label}</div>
            <div className="menu_item_sub_label">{item.subLabel}</div>
          </div>
        );
      })
    );
  };
  const Buttons = () => {
    return (
      <div className="button_container">
        <button className="btn btn-signin" onClick={() => navigatePages("/login")}>
          {t("functional-button.login")}
        </button>
        <button className="btn btn-register" onClick={() => navigatePages("/register")}>
          {t("functional-button.register")}
        </button>
      </div>
    );
  };

  //   func
  const [currentIndexDropdown, setCurrentIndexDropdown] = useState("");

  const handleChangeItemDropdown = (e: string) => {
    console.log("click ", e);
    setCurrentIndexDropdown(e);
  };
  const navigatePages = (path: string) => {
    navigate(path);
  };
  return (
    <Header className="header-pc-component">
      <Row className="content" align="middle" justify="space-between">
        {/* Left content */}
        <Col xl={6} md={7} className="content_left">
          <div className="logo">Booking Care logo</div>
        </Col>
        <Col xl={12} md={0} className="content_center">
          {menuNavigation(menuitems)}
        </Col>
        <Col md={10} className="content_center_tablet">
          <Menu
            className="menu_dropdown"
            onClick={(e) => handleChangeItemDropdown(e.key)}
            selectedKeys={[currentIndexDropdown]}
            mode="horizontal"
            items={items}
          >
            Danh
          </Menu>
        </Col>
        <Col xl={6} md={7} className="content_right">
          {Buttons()}
        </Col>
      </Row>
    </Header>
  );
};

export default HeaderPcComponent;
