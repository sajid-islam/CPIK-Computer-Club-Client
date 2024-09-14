import {
    createBrowserRouter,
} from "react-router-dom";
import Root from "../layout/Root";
import Home from "../pages/Home";
import ErrorPages from "../components/ErrorPages";
import Blog from "../pages/Blog";
const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        errorElement: <ErrorPages/>,
        children:[
            {
                path:"/",
                element:<Home/>
            },
            {
                path:"/blog",
                element:<Blog/>
            }
        ]
    }
])

export default router