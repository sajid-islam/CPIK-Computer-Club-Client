import { Link } from "react-router-dom";
import BreadCrumbs from "../../components/BreadCrumbs/BreadCrumbs";
import { MdPostAdd } from "react-icons/md";

const MyBlogs = () => {
    const breadcrumbData = [
        { path: "/dashboard/dashboardHome", label: "Dashboard" },
        { path: "/dashboard/myBlogs", label: "Blogs" },
    ];
    return (
        <section>
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="text-2xl font-semibold">Blogs</h3>
                    <BreadCrumbs breadcrumbData={breadcrumbData} />
                </div>
                <Link to="/dashboard/myBlogs/create-a-blog" className="btn primary-btn">
                    <button>Create New</button>
                    <MdPostAdd size={20} />
                </Link>
            </div>
        </section>
    );
};

export default MyBlogs;
