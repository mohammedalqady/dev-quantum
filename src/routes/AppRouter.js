import MainLayout from "../layouts/MainLayout";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "../pages/home/HomePage";
import LoginPage from "../pages/auth/LoginPage";
import Hardware from "../pages/hardware/Hardware";
import UsedHardware from "../pages/hardware/used/UsedHardware";
import NewHardware from "../pages/hardware/new/NewHardware";
import AboutUs from "../pages/aboutus/AboutUs";

import styles from "../styles/appRouter.module.css";
import ProductDetails from "../pages/products/ProductDetails";
import CartPage from "../pages/cart/CartPage";
import SectionPage from "../pages/section/SectionPage";
import Location from "../pages/location/Location";
import RegisterPage from "../pages/auth/RegisterPage";
import RequireAuth from "../pages/auth/RequireAuth";
import Dashboard from "../pages/admin/Dashboard";
import Notfound404 from "../components/err/Notfound404";
import AddProduct from "../pages/admin/products/AddProduct";
import UpdateProduct from "../pages/admin/products/UpdateProduct";
import ProductList from "../pages/admin/products/ProductList";
import GoUpButton from "../components/goUpButton/GoUpButton";

const { app } = styles;

const router = createBrowserRouter([
  // puplick routs
  {
    path: "/",
    element: <MainLayout />,
    // errorElement: <Error />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/notfound404",
        element: <Notfound404 />,
      },
      {
        path: "/product/:id",
        element: <ProductDetails />,
      },
      {
        path: "/cart",
        element: <CartPage />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
      {
        path: "/section",
        element: <SectionPage />,
      },
      {
        path: "/aboutus",
        element: <AboutUs />,
      },
      {
        path: "/location",
        element: <Location />,
      },
      {
        path: "/hardware",
        element: <Hardware />,
      },
      {
        path: "/hardware/new",
        element: <NewHardware />,
      },
      {
        path: "/hardware/used",
        element: <UsedHardware />,
      },
      {
        path: "/section/software",
        // element: <Software />,
      },
      {
        path: "/section/maintenance",
        // element: <Maintenance />,
      },
      {
        path: "categories",
        // element: <Categories />,
      },
      // protect routes
      {
        element: <RequireAuth />,
        children: [
          {
            path: "/dashboard",
            element: <Dashboard />,
          },
          {
            path: "/addproduct",
            element: <AddProduct />,
          },
          {
            path: "/productslist",
            element: <ProductList />,
          },
          {
            path: "/updateproduct/:id",
            element: <UpdateProduct />,
          },
        ],
      },
      // {
      //   path: "products/:prefix",
      //   // element: <Products />,
      //   loader: ({ params }) => {
      //     // console.log(params)
      //     if (
      //       typeof params.prefix !== "string" ||
      //       !/^[a-z]+$/i.test(params.prefix)
      //     ) {
      //       throw new Response("Bad Request", {
      //         statusText: "Category not fount",
      //         status: 400,
      //       });
      //     }
      //     return true;
      //   },
      // },
    ],
  },
]);

const AppRouter = () => {
  return (
    <div className={app}>
      <RouterProvider router={router} />
      <GoUpButton />
    </div>
  );
};

export default AppRouter;
