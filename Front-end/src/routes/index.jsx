import LayoutDefaultAdmin from "../LayoutDefault/Admin";
import LayoutDefaultClient from "../LayoutDefault/Client";
import About from "../pages/About";
import ProductManagement from "../pages/Admin/Products";
import CreateProduct from "../pages/Admin/Products/createProduct";
import EditProduct from "../pages/Admin/Products/editProduct";
import LoginAdmin from "../pages/Admin/Auth/login";
import Contact from "../pages/Contact";
import Home from "../pages/Home";
import Product from "../pages/Product";
import AccoutManagement from "../pages/Admin/Accouts";
import Dashboard from "../pages/Admin/Dashboard";
import PrivateRoutes from "../components/PrivateRoutes";
import Roles from "../pages/Admin/Roles";
import Permission from "../pages/Admin/Roles/permission";
import Category from "../pages/Admin/Category";
import LoginClient from "../pages/AuthClient/Login";
import RegisterClient from "../pages/AuthClient/Register";
import ForgotPassword from "../pages/AuthClient/Password/forgot";
import OTPPassword from "../pages/AuthClient/Password/otp";
import ResetPassword from "../pages/AuthClient/Password/reset";
import DetailProduct from "../pages/Product/detailProduct";

export const routes = [
  {
    path: "/",
    element: <LayoutDefaultClient />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "about",
        element: <About />
      },
      {
        path: "products",
        element: <Product />
      },
      {
        path: "products/:id",
        element: <DetailProduct />
      },
      {
        path: "contact",
        element: <Contact />
      },
      {
        path: "/password/reset",
        element: <ResetPassword/>
      },
    ]
  },
  {
    path: "/login",
    element: <LoginClient />
  },
  {
    path: "/register",
    element: <RegisterClient />
  },
  {
    path: "/password/forgot",
    element: <ForgotPassword/>
  },
  {
    path: "/password/otp",
    element: <OTPPassword/>
  },
 
  {
    path: "/admin",
    element: <PrivateRoutes />,
    children: [
      {
        path: "",
        element: <LayoutDefaultAdmin />,
        children: [
          {
            path: "dashboard",
            element: <Dashboard />
          },
          {
            path: "category",
            element: <Category />
          },
          {
            path: "product",
            children: [
              {
                index: true,
                element: <ProductManagement />,
              },
              {
                path: 'create',
                element: <CreateProduct />
              },
              {
                path: 'edit/:id',
                element: <EditProduct />
              }
            ]
          },
          {
            path: "account",
            element: <AccoutManagement />
          },
          {
            path: "roles",
            element: <Roles />,
          },
          {
            path: "roles/permission",
            element: <Permission />,
          }

        ],
      },
    ]
  },
  {
    path: "/admin/login",
    element: <LoginAdmin />
  },

]