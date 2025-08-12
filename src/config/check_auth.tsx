import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { TOKEN_KEY } from "../lib/interceptor";

interface RouteGuardProps {
    requiredRole?: string;
}

const RouteGuard: React.FC<RouteGuardProps> = ({ requiredRole }) => {
    const location = useLocation();
    const token = localStorage.getItem(TOKEN_KEY);
    const userRole = localStorage.getItem("user_role");

    if (!token) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (requiredRole && userRole !== requiredRole) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
};

export default RouteGuard;
