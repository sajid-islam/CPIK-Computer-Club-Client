import { Link } from "react-router-dom";

const CoursesSection = () => {
    return (
        <section>
            <div>
                <h1 className="text-4xl font-bold mt-20 text-center ">
                    Our Courses
                </h1>
            </div>
            <div className="w-full bg-[#effaff] border-[#def3ff] border-2 rounded-lg mt-10 py-10 px-5 lg:px-20 flex flex-col lg:flex-row justify-between items-center gap-10">
                <div className="lg:w-2/3">
                    <h4 className="text-xl font-semibold text-[#00a8e8]">
                        Front-End Development{" "}
                    </h4>
                    <h2 className="responsive-title font-bold mt-4">
                        Beginner-Friendly Course by{" "}
                        <span className="text-[#00a8e8]">Senior Brothers </span>
                        at an Affordable Price
                    </h2>
                </div>
                <div className="w-full lg:w-auto">
                    <Link
                        to="/courseDetails/66fd1bf97cf96a06e0a2a9de"
                        className="btn secondary-btn w-full lg:w-auto "
                    >
                        Uncover the Course
                    </Link>
                </div>
            </div>
            <div className="flex justify-center mt-10 ">
                <Link
                    to="/courses"
                    className="btn primary-btn px-10 w-full md:w-auto"
                >
                    View All Course
                </Link>
            </div>
        </section>
    );
};

export default CoursesSection;
