import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Components/Root/Root';
import Home from './Components/Home/Home';
import AllProducts from './Components/AllProducts/AllProducts';
import AuthProvider from './AuthProvider/AuthProvider';
import Register from './Components/Register/Register';
import Login from './Components/Login/Login';
import PrivateRoute from './PrivateRout/PrivateRout';
import MyProducts from './Components/MyProduct/MyProducts';
import MyBids from './Components/MyBid/MyBids';
import ProductDetails from './Components/ProductDetails/ProductDetails';
import CreateProduct from './Components/CreateProduct/CreateProduct';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        path: "/",
        Component: Home
      },
      {
        path: "/allproducts",
        Component: AllProducts
      },
      {
        path: "/register",
        Component: Register
      },
      {
        path: "/login",
        Component: Login
      },
      {
        path: "/myproducts",
        element: <PrivateRoute><MyProducts></MyProducts></PrivateRoute>

      },
      {
        path: "/mybids",
        element: <PrivateRoute><MyBids></MyBids></PrivateRoute>
      },
      {
        path: "/product-details/:id",
        loader:({params}) => fetch(`http://localhost:3000/products/${params.id}`),
       element: <PrivateRoute><ProductDetails></ProductDetails></PrivateRoute>
      },
      {
        path:"/createproduct",
        element:<PrivateRoute><CreateProduct></CreateProduct></PrivateRoute>
      }
    ]
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />,
    </AuthProvider>
  </StrictMode>,
)
