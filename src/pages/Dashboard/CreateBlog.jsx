import BreadCrumbs from "../../components/BreadCrumbs/BreadCrumbs";
import CreateAndUpdateBlogForm from "../../components/DashboardComponents/CreateAndUpdateBlogForm";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import toast from "react-hot-toast";
import useUser from "../../hooks/useUser";
import { useState } from "react";
import useUserRole from "../../hooks/useUserRole";

const CreateBlog = () => {
    const { userRole } = useUserRole();
    const breadcrumbData = [
        {
            path: "/dashboard/dashboardHome",
            label: "Dashboard",
        },
        {
            path: `/dashboard/${
                userRole.role === "admin" ? "allBlogs" : "myBlogs"
            }`,
            label: "Blogs",
        },
        {
            label: "Create Blog",
        },
    ];

    const { userData } = useUser();
    const axiosPrivate = useAxiosPrivate();
    const [uploading, setUploading] = useState(false);
    const [uploaded, setUploaded] = useState(false);

    const handlePostBlog = (blogData) => {
        console.log(blogData);
        const { title, content, coverPhoto, category, tags, slug } = blogData;
        const newBlog = {
            title,
            content,
            coverPhoto,
            category,
            tags,
            slug,
            authorId: userData._id,
        };

        axiosPrivate
            .post("/blogs", newBlog)
            .then((res) => {
                if (res.status === 201) {
                    setUploading(false);
                    setUploaded(true);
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
            <CreateAndUpdateBlogForm
                handlePostBlog={handlePostBlog}
                uploading={uploading}
                setUploading={setUploading}
                uploaded={uploaded}
            />
        </div>
    );
};

export default CreateBlog;
