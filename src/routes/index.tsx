import { Routes, Route } from "react-router-dom";
import HomePage from "../page/Homepage";
import LoginPage from "../page/LoginPage/LoginPage";
import DefaultLayout from "../layout/DefaultLayout";

export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<DefaultLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/home" element={<HomePage />} />
                <Route path="/services" element={<HomePage />} />
                <Route path="/contact" element={<HomePage />} />
                <Route path="/self" element={<HomePage />} />
            </Route>

            {/* //Đăng nhập */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<LoginPage />} />

        </Routes>
    );
}

