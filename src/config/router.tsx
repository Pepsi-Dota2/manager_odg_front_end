import { createBrowserRouter } from "react-router-dom";
import Auth from "../page/auth/Auth";
import RegisterPage from "../page/auth/component/Register";
import HomeSaleAdminPage from "../page/sale_admin/SaleAdminPage";
import DefaultLayout from "../layout/DefaultLayout";
import AboutPage from "../page/about/AboutPage";
import RouteGuard from "./check_auth";
import CreateProject from "../page/sale_admin/component/CreateProject";
import OpenProject from "../page/sale_admin/component/RequestOpenProject";
import HomeSaleManagerPage from "../page/sale_manager/SaleanagerPage";
import WaitingApprovePage from "../page/sale_admin/component/WaitingApprove";
import AccountAdminPage from "../page/account_admin/AccountAdmin";
import ServiceAdminPage from "../page/service_admin/ServiceAdmin";
import ProjectDetailBOQPage from "../page/service_admin/component/ProjectDetailBOQ";
import CreateBoqProject from "../page/service_admin/component/CreateBoq";
import ServiceManagetTop from "../page/service_manager_top/ServiceManagerTop";
import TopManager from "../page/top_manager/TopManager";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Auth />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/admin",
    element: <RouteGuard requiredRole="sale_admin" />,
    children: [
      {
        path: "sale",
        element: <DefaultLayout />,
        children: [
          {
            index: true,
            element: <HomeSaleAdminPage />,
          },
          {
            path: "create",
            element: <CreateProject />,
          },
          {
            path: "update/:id",
            element: <CreateProject />,
          },
          {
            path: "create/project/:id",
            element: <OpenProject />,
          },
          {
            path: "approve",
            element: <WaitingApprovePage />,
          },
          {
            path: "contract",
            element: <AboutPage />,
          },
        ],
      },
    ],
  },
  {
    path: "/manager",
    element: <RouteGuard requiredRole="sale_manager" />,
    children: [
      {
        path: "sale",
        element: <DefaultLayout />,
        children: [
          {
            index: true,
            element: <HomeSaleManagerPage />,
          },
          {
            path: "create",
            element: <CreateProject />,
          },
          {
            path: "update/:id",
            element: <CreateProject />,
          },
          {
            path: "create/project/:id",
            element: <OpenProject />,
          },
          {
            path: "approve",
            element: <AboutPage />,
          },
          {
            path: "contract",
            element: <AboutPage />,
          },
        ],
      },
    ],
  },

  {
    path: "/account",
    element: <RouteGuard requiredRole="account_admin" />,
    children: [
      {
        path: "admin",
        element: <DefaultLayout />,
        children: [
          {
            index: true,
            element: <AccountAdminPage />,
          },
          {
            path: "create",
            element: <CreateProject />,
          },
          {
            path: "update/:id",
            element: <CreateProject />,
          },
          {
            path: "create/project/:id",
            element: <OpenProject />,
          },
          {
            path: "approve",
            element: <AboutPage />,
          },
          {
            path: "contract",
            element: <AboutPage />,
          },
        ],
      },
    ],
  },

  {
    path: "/service",
    element: <RouteGuard requiredRole="service_admin" />,
    children: [
      {
        path: "admin",
        element: <DefaultLayout />,
        children: [
          {
            index: true,
            element: <ServiceAdminPage />,
          },
          {
            path: "detail/:id",
            element: <ProjectDetailBOQPage />,
          },
          {
            path: "create/:id",
            element: <CreateBoqProject />,
          },
        ],
      },
    ],
  },

  {
    path: "/service",
    element: <RouteGuard requiredRole="service_manager" />,
    children: [
      {
        path: "manager",
        element: <DefaultLayout />,
        children: [
          {
            index: true,
            element: <ServiceManagetTop />,
          },
        ],
      },
    ],
  },
  {
    path: "/top",
    element: <RouteGuard requiredRole="top_manager" />,
    children: [
      {
        path: "manager",
        element: <DefaultLayout />,
        children: [
          {
            index: true,
            element: <TopManager />,
          },
        ],
      },
    ],
  },

]);  