import { createBrowserRouter } from "react-router";
import RootLayout from "./pages/RootLayout";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ArchitecturePage from "./pages/ArchitecturePage";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CartPage from "./pages/CartPage";
import AdminPage from "./pages/AdminPage";
import ProductDetailPage from "./pages/ProductDetailPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "productos",
        Component: ProductsPage,
      },
      {
        path: "productos/:id",
        Component: ProductDetailPage,
      },
      {
        path: "arquitectura",
        Component: ArchitecturePage,
      },
      {
        path: "dashboard",
        Component: DashboardPage,
      },
      {
        path: "carrito",
        Component: CartPage,
      },
      {
        path: "admin",
        Component: AdminPage,
      },
    ],
  },
  {
    path: "login",
    Component: LoginPage,
  },
  {
    path: "registro",
    Component: RegisterPage,
  },
]);