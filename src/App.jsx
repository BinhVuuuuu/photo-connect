import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "./components/Layout";

import ProtectedRoute from "./components/ProtectedRoute";

import AuthPage from "./pages/AuthPage";

import HomePage from "./pages/HomePage";
import FindPage from "./pages/FindPage";
import AboutPage from "./pages/AboutPage";
import ContributePage from "./pages/ContributePage";
import PhotographerDetailPage from "./pages/PhotographerDetailPage";

export default function App() {

    return (

        <Routes>

            <Route path="/auth" element={<AuthPage />} />

            <Route
                element={
                    <ProtectedRoute>
                        <Layout />
                    </ProtectedRoute>
                }
            >

                <Route path="/" element={<HomePage />} />

                <Route path="/tim-tho" element={<FindPage />} />

                <Route path="/ve-du-an" element={<AboutPage />} />

                <Route path="/dong-gop" element={<ContributePage />} />

                <Route path="/tho/:id" element={<PhotographerDetailPage />} />

            </Route>

            <Route
                path="*"
                element={<Navigate to="/auth" replace />}
            />

        </Routes>

    );

}