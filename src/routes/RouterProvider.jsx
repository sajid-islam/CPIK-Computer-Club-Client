import {
    createBrowserRouter,
} from "react-router-dom";
import Root from "../layout/Root";
import Home from "../pages/Home";
import ErrorPage from "../pages/ErrorPage";
import Courses from "../pages/Courses";
import CourseDetails from "../pages/CourseDetails";
import Blog from "../pages/Blog";
import BlogDescription from "../components/BlogSection/BlogDescription";
const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        errorElement: <ErrorPage />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/courses",
                element: <Courses />
            },
            {
                path: "/courseDetails/:id",
                element: <CourseDetails />
            },
            {
                path:"/blog",
                element:<Blog/>
            },
            {
                path:"/blog/:id",
                element:<BlogDescription/>
            }
        ]
    }
])

export default router