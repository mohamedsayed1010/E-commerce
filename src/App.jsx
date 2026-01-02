import { createHashRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home/Home";
import Cart from "./components/Cart/Cart";
import Login from "./components/Login/Login";
import Brands from "./components/Brands/Brands";
import Category from "./components/Category/Category";
import Register from "./components/Register/Register";
import Error from "./components/Error/Error";
import Layout from "./components/Layout/Layout";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import { Toaster } from "react-hot-toast";
import AuthContextProvider from "./Context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import CartContextProvider from "./Context/CartContext";
import Payment from "./components/Payment/Payment";
import AllOrders from "./components/AllOrders/AllOrders";
import { Helmet } from "react-helmet";



function App() {

 const x =new QueryClient()
 
  const router = createHashRouter([
    {path: '', element:<Layout/>, children:[
      {path: '/' , element:<ProtectedRoute><Home/></ProtectedRoute>},
      {path: '/cart' , element:<ProtectedRoute><Cart/></ProtectedRoute> },
      {path: '/productDetails/:id' , element:<ProtectedRoute><ProductDetails/></ProtectedRoute> },
      {path: '/register' , element: <Register/>},
      {path: '/login' , element: <Login/>},
      {path: '/brands' , element: <ProtectedRoute><Brands/></ProtectedRoute>},
      {path: '/category' , element: <ProtectedRoute><Category/></ProtectedRoute>},
      {path: '/payment' , element: <ProtectedRoute><Payment/></ProtectedRoute>},
      {path: '/allorders' , element: <ProtectedRoute><AllOrders/></ProtectedRoute>},
      {path: '*' , element: <Error/>},
    ]}
  ])
  return (
    <>
    <QueryClientProvider client={x}>
      <AuthContextProvider>
        <CartContextProvider>
             <Helmet>
                <meta charSet="utf-8" />
                <title>Fresh Cart</title>
                <link rel="canonical" href="http://mysite.com/example" />
            </Helmet>
        <Toaster/> 
        <RouterProvider router={router} />
        </CartContextProvider>
      </AuthContextProvider>
    </QueryClientProvider>
    </>
  )
}

export default App
