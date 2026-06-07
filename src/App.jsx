import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom"
import Home from "./components/Home/Home"
import Brands from "./components/Brands/Brands"
import Cart from "./components/Cart/Cart"
import Login from "./components/Login/Login"
import Register from "./components/Register/Register"
import Layout from "./components/Layout/Layout"
import Footer from "./components/Footer/Footer"
import Error from "./components/Error/error"
import Loadingscreen from "./components/Loadingscreen/Loadingscreen"
import ProductDetails from "./components/ProductDetails/ProductDetails"
import BrandProducts from "./components/BrandProducts/BrandProducts"
import Profile from "./components/Profile/profile"
import jwtDecode from "jwt-decode"
import { useEffect, useState } from "react"
import CartContextProvider from "./CartContext/CartContextProvider"
import Payment from "./components/Payment/payment"
import AllOrders from "./components/AllOrders/AllOrders"


export default function App() {

   function ProtectedRoute({ children }) {
      if (crrUser == null) {
         return <Navigate to="/login" />
      }
      else {
         return <>
            {children}
         </>
      }
   }

   const [crrUser, setCrrUser] = useState(null)

   function getUserData() {
      const userData = jwtDecode(localStorage.getItem("token"));
      setCrrUser(userData)
   }

   function clearUserData() {
      localStorage.removeItem("token");
      setCrrUser(null);
   }

   const router = createBrowserRouter([
      {
         path: "", element: <Layout clearUserData={clearUserData} crrUser={crrUser} />, children: [
            { path: "", element: <CartContextProvider><Home /></CartContextProvider> },
            { path: "home", element: <CartContextProvider><Home /></CartContextProvider> },
            { path: "brands", element: <Brands /> },
            { path: "cart", element: <CartContextProvider> <ProtectedRoute><Cart crrUser={crrUser} /></ProtectedRoute> </CartContextProvider> },
            { path: "allorders", element:  <ProtectedRoute><AllOrders crrUser={crrUser} /></ProtectedRoute> },
            { path: "login", element: <Login getUserData={getUserData} crrUser={crrUser} /> },
            { path: "register", element: <Register /> },
            { path: "footer", element: <Footer /> },
            { path: "payment", element: <ProtectedRoute><CartContextProvider><Payment /></CartContextProvider></ProtectedRoute> },
            { path: "profile", element: <ProtectedRoute><Profile crrUser={crrUser} /></ProtectedRoute> },
            { path: "brandproducts/:id", element: <ProtectedRoute><BrandProducts /></ProtectedRoute> },
            { path: "productdetails/:id", element: <ProtectedRoute> <CartContextProvider><ProductDetails /></CartContextProvider></ProtectedRoute> },
            { path: "loadingscreen", element: <Loadingscreen /> },
            { path: "*", element: <Error /> },
         ]
      }
   ])

   useEffect(function () {
      if (localStorage.getItem("token") != null && crrUser == null) {
         getUserData();
      }
   }, []);

   return <>
      <RouterProvider router={router} />
   </>
}