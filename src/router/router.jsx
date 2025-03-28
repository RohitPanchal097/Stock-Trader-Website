import { createBrowserRouter } from "react-router";
import Home from "../pages/Home/Home";
import App from "../App";
import AboutUs from "../pages/AboutUs/AboutUs";
const router = createBrowserRouter([
    { 
        path: "/", element: <App></App> ,
        children:[
            {
                path: "/home",
                element: <Home></Home>,
            },
            {
                path: "/about us",
                element: <AboutUs></AboutUs>
            },
            // {
            //     path: "/services",
            //     element: <services></services>,
            //     children: [
            //         {
            //             path:"/premium-telegram-channel",
            //             element:  <Telegram></Telegram>
            //         },
            //         {
            //             path:"/telegram",
            //             element:  <Telegram></Telegram>
            //         },
            //         {
            //             path:"/telegram",
            //             element:  <Telegram></Telegram>
            //         }
            //     ]

            // }
        ]
        
    }]);


    export default router;
