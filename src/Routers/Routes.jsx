import { createBrowserRouter } from "react-router";
import RootLayout from "../RootLayout";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import Installation from "../Pages/Installation";
import Error404 from "../Pages/Error404";
import AppDetails from "../Pages/AppDetails";
import NotFound from "../Components/NotFound";




export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    errorElement:<Error404></Error404>,
    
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
        Component: Apps,
      },
      {
        path: '/installation',
        Component: Installation
      },
      {
        path: 'apps/:id',
        Component: AppDetails
      },
      {
        path: '*',
        Component: Error404
      }
    ]
  }
])