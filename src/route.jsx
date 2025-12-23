import { createBrowserRouter } from "react-router-dom";

import AuthLayout from "./layout/AuthLayout.jsx";
import MainLayout from "./layout/MainLayout.jsx";

import Home from "./pages/home/Home";
import Cart from "./pages/cart/Cart";
import Login from "./pages/login/Contact.jsx";
import Contact from "./pages/contact/Login.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,

    children: [{ 
        path: "home",
        element: <Home />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
    ]}

    ,{
    path:'/auth',
    element:<AuthLayout/>,
    children:[
      {
      path:'login',
      element:<Login/>
    },
    {
      path:'contact',
      element:<Contact/>
    }
  ]}
]);

export default router;
