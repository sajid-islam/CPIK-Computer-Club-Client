import { createBrowserRouter } from "react-router-dom";
import Root from "../layout/Root";
import Home from "../pages/Home";
import ErrorPage from "../pages/ErrorPage";
import Courses from "../pages/Courses";
import CourseDetails from "../pages/CourseDetails";
import Blog from "../pages/Blog";
import SignIn from "../pages/auth/SignIn";
import Register from "../pages/auth/Register";
import Profile from "../pages/Profile";
import PrivateRoute from "./PrivateRoute";
import Webcam from "../pages/Webcam";
import ClubJoiningForm from "../pages/ClubJoiningForm";
import Dashboard from "../layout/Dashboard";
import DashboardHome from "../pages/Dashboard/DashboardHome";
import JoinRequests from "../pages/Dashboard/JoinRequests";
import NormalUserRoute from "./NormalUserRoute";
import MembersList from "../pages/Dashboard/MembersList";
import MyBlogs from "../pages/Dashboard/MyBlogs";
import CreateBlog from "../pages/Dashboard/CreateBlog";
import AllBlogs from "../pages/Dashboard/AllBlogs";
import BlogDetails from "../components/BlogComponents/BlogDetails";
import StudyTour from "../pages/StudyTour";
const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        errorElement: <ErrorPage />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/courses",
                element: <Courses />,
            },
            {
                path: "/courseDetails/:id",
                element: <CourseDetails />,
            },
            {
                path: "/blog",
                element: <Blog />,
            },
            {
                path: "/blog/:slug",
                element: <BlogDetails />,
            },
            {
                path: "/signIn",
                element: <SignIn />,
            },
            {
                path: "/register",
                element: <Register />,
            },
            {
                path: "/profile",
                element: (
                    <PrivateRoute>
                        <Profile />
                    </PrivateRoute>
                ),
            },
            {
                path: "/webcam",
                element: (
                    <PrivateRoute>
                        <Webcam />
                    </PrivateRoute>
                ),
            },
            {
                path: "/clubJoiningForm",
                element: (
                    <PrivateRoute>
                        <NormalUserRoute>
                            <ClubJoiningForm />
                        </NormalUserRoute>
                    </PrivateRoute>
                ),
            },
            {
                path: "/studyTour",
                element: <StudyTour />,
            },
        ],
    },
    {
        path: "dashboard",
        element: (
            <PrivateRoute>
                <Dashboard />
            </PrivateRoute>
        ),
        children: [
            {
                path: "dashboardHome",
                element: <DashboardHome />,
            },
            {
                path: "joinRequests",
                element: <JoinRequests />,
            },
            {
                path: "membersList",
                element: <MembersList />,
            },
            {
                path: "myBlogs",
                element: <MyBlogs />,
            },
            {
                path: "create-a-blog",
                element: <CreateBlog />,
            },
            {
                path: "allBlogs",
                element: <AllBlogs />,
            },
        ],
    },
]);

export default router;
