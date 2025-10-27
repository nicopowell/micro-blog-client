import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";
import CreatePostPage from "../pages/CreatePostPage.jsx";
import ProtectedRoute from "../components/ProtectedRoute.jsx";
import EditPostPage from "../pages/EditPostPage.jsx";

const RoutesViews = () => {
    return (
        <Routes>
            {/* Rutas públicas */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Rutas Protegidas */}
            <Route element={<ProtectedRoute />}>
                <Route path="/create-post" element={<CreatePostPage />} />
                <Route path="/edit-post/:idPost" element={<EditPostPage />} />
            </Route>
        </Routes>
    );
};

export default RoutesViews;
