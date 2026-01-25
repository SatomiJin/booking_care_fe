import { Button, Checkbox, Form, Input } from 'antd';
import './LoginComponent.scss'
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
const LoginComponent = () => {
    const { t } = useTranslation()
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        remember: false
    });

    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleCheckboxChange = (e: any) => {
        setFormData({ ...formData, remember: e.target.checked });
    };
    console.log(formData);


    return (
        <div className="login-container">
            <div className="form_container">
                <div className='form-title'>{t('login.login')}</div>
                <form className='form-content' autoComplete='on'>
                    <div className='item'>
                        <input className='item_input' onChange={(e) => handleOnChange(e)} name="email" value={formData.email} type="email" placeholder=" " autoComplete="email" />
                        <label className='item_label' htmlFor="email">{t('login.email')}</label>
                    </div>
                    <div className='item'>
                        <input className='item_input' onChange={(e) => handleOnChange(e)} name="password" value={formData.password} type="password" placeholder=" " autoComplete="current-password" />
                        <label className='item_label' htmlFor="password">{t('login.password')}</label>
                    </div>
                    <div className='remember_item'>
                        <Checkbox onChange={handleCheckboxChange}>{t('login.remember')}</Checkbox>
                    </div>
                    <div className='button_container'>
                        <button className='btn btn-login'>{t("login.login")}</button>
                    </div>
                </form>
            </div>
        </div>
    )
};
export default LoginComponent;