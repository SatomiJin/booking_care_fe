import { Col, Row } from "antd"
import "./MobileHeader.scss"
import { ContactsOutlined, HomeOutlined, OrderedListOutlined, UserOutlined } from "@ant-design/icons"
import { useTranslation } from "react-i18next"
const MobileHeader = () => {
    const { t } = useTranslation()
    const servicesItem = [
        {
            key: "specialists",
            label: t("header.specialist"),
        },
        {
            key: "hospital",
            label: t("header.hospital"),
        },
        {
            key: "doctor",
            label: t("header.doctor"),
        },
        {
            key: "package",
            label: t("header.package"),
        },
    ];
    const headerBottomItems = [
        {
            key: "home",
            text: t("header.home"),
            icon: <HomeOutlined />,
        },
        {
            key: "services",
            text: t("header.service"),
            icon: <OrderedListOutlined />
        },
        {
            key: "contact",
            text: t("header.contact"),
            icon: <ContactsOutlined />
        },
        {
            key: "self",
            text: t("header.self"),
            icon: <UserOutlined />
        }
    ]


    //redirect 
    const redirectPage = (key: string) => {
        if (key === 'services') return
        alert(key)
    }

    return (
        <div className="mobile-header_container">
            <Row className="mobile-header_top">
                <Col className="top-item" span={6}>1</Col>
                <Col className="top-item" span={6}>1</Col>
                <Col className="top-item" span={6}>1</Col>
                <Col className="top-item" span={6}>1</Col>

            </Row>
            <Row className="mobile-header_bottom">
                {headerBottomItems?.map((item) => {
                    return (
                        <Col className="bottom-item" span={6} onClick={() => redirectPage(item.key)}>
                            <div className="icon">{item.icon}</div>
                            <div className="text">{item.text}</div>
                        </Col>
                    )
                })}
            </Row>
        </div >
    )
}

export default MobileHeader