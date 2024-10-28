import { useContext } from "react";
import BreadCrumbs from "../../components/BreadCrumbs/BreadCrumbs";
import CreateAndUpdateBlogForm from "../../components/DashboardComponents/CreateAndUpdateBlogForm";
import { AuthContext } from "../../context/AuthProvider";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import toast from "react-hot-toast";

const CreateBlog = () => {
    const breadcrumbData = [
        {
            path: "/dashboard/dashboardHome",
            label: "Dashboard",
        },
        {
            path: "/dashboard/myBlogs",
            label: "Blogs",
        },
        {
            label: "Create Blog",
        },
    ];

    const { user } = useContext(AuthContext);
    const axiosPrivate = useAxiosPrivate();

    const handlePostBlog = (blogData) => {
        console.log(blogData);
        const { title, content, coverPhoto, category, tags } = blogData;
        const newBlog = {
            title,
            content,
            coverPhoto,
            category,
            tags,
            author: {
                name: user.displayName,
                email: user.email,
                image: user.photoURL,
            },
        };

        axiosPrivate
            .post("/blogs", newBlog)
            .then((res) => {
                if (res.status === 201) {
                    return toast.success("Blog Created Successfully");
                }
            })
            .catch((err) => {
                console.error(err);
            });
    };

    return (
        <div>
            <div>
                <h1 className="text-2xl font-semibold">Create Blog</h1>
                <BreadCrumbs breadcrumbData={breadcrumbData} />
            </div>
            <CreateAndUpdateBlogForm handlePostBlog={handlePostBlog} />
        </div>
    );
};

export default CreateBlog;
