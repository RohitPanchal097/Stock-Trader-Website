import { createBrowserRouter } from "react-router";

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
                element: <About></About>
            },
            {
                path: "/services",
                element: <services></services>,
                children: [
                    {
                        path:"/telegram",
                        element:  <Telegram></Telegram>
                    },
                    {
                        path:"/telegram",
                        element:  <Telegram></Telegram>
                    },
                    {
                        path:"/telegram",
                        element:  <Telegram></Telegram>
                    }
                ]

            }
        ]
        
    }]);
