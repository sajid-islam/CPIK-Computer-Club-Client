import { NavLink } from "react-router-dom";

const BreadCrumbs = () => {
    const breadCrumbData = [
        { path: "/", label: "Home" },
        { path: "/courses", label: "Courses" },
        { path: "/courseDetails", label: "CourseDetails" },
    ]
    return (
        <div className="breadcrumbs">
            <ul>
                {
                    breadCrumbData.map((breadCrump, idx) => (
                        <li key={idx}>
                            <NavLink to={breadCrump.path} >{breadCrump.label}</NavLink>
                        </li>
                    ))
                }
            </ul>
        </div>
    );
};

export default BreadCrumbs;