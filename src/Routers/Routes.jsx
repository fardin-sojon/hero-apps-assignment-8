import { createBrowserRouter } from "react-router";
import RootLayout from "../RootLayout";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import Installation from "../Pages/Installation";




export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout></RootLayout>,
    
    children: [
      {
        index:true,
        Component: Home
      },
      {
        path: '/home',
        Component: Home
      },
      {
        path: '/apps',
        Component: Apps
      },
      {
        path: '/installation',
        Component: Installation
      },
    ]
  }
])