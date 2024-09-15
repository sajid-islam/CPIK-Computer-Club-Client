import BreadCrumbs from "../components/BreadCrumbs/BreadCrumbs";

const CourseDetails = () => {
     const breadcrumbData = [
        {path: "/", label: "Home"},
        {path: "/courses", label: "Courses"},
        {label: "Course Details"},

     ]
    return (
        <section className="px-5 md:px-10 lg:px-28 mt-10">
            <div className="w-full bg-[#f6f6f6] py-10 px-20 rounded-md flex flex-col lg:flex-row items-center gap-10 ">
                <div className="flex-1">
                    <BreadCrumbs breadcrumbData={breadcrumbData}/>
                </div>
                <div className="w-1/3 bg-[#00a8e8] rounded-sm relative top-14">
                    <img
                        className="rounded-sm relative right-3 bottom-3"
                        src="https://i.postimg.cc/DfCFkBr9/person-front-computer-working-html.jpg" alt="" />
                </div>
            </div>
        </section>
    );
};

export default CourseDetails;