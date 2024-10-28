import BreadCrumbs from "../../components/BreadCrumbs/BreadCrumbs";
import CreateAndUpdateBlogForm from "../../components/DashboardComponents/CreateAndUpdateBlogForm";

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

    const handlePostBlog = (blogData) => {
        console.log(blogData);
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
