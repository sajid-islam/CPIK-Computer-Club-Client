import { Link } from "react-router-dom";
import BreadCrumbs from "../components/BreadCrumbs/BreadCrumbs";

const CourseDetails = () => {
    const breadcrumbData = [
        { path: "/", label: "Home" },
        { path: "/courses", label: "Courses" },
        { label: "Course Details" },

    ]
    const feats = [
        "HTML",
        "TailwindCSS",
        "NodeJs",
        "React",
        "Responsive design techniques",
        "Hands-on projects",
        "Low cost"
    ]

    const instructors =
        [
            {
                "name": "Sajid Islam",
                "image": "https://i.postimg.cc/rFQvdVfq/profile-pic-4.png",
                "portfolio": "https://personal-portfolio-two-rose.vercel.app/"
            },
            {
                "name": "Masum",
                "image": "https://i.postimg.cc/ZqKkpxTP/455259444-1978722289244802-9136111614916996373-n.jpg",
                "portfolio": "https://66e2a2dcfd67e4251b3086c6--glittering-rabanadas-c4bcfc.netlify.app/"
            }
        ]

    return (
        <section className="px-5 md:px-10 lg:px-28 mt-10">
            <div className="w-full bg-[#f6f6f6] py-10 px-5 md:px-20 rounded-md flex flex-col lg:flex-row items-center gap-10 ">
                <div className="flex-1 space-y-5">
                    <BreadCrumbs breadcrumbData={breadcrumbData} />

                    {/* Title */}
                    <div className="space-y-3">
                        <h1 className="text-4xl font-bold">
                            Front-End Development
                        </h1>
                        <p className="text-[#747474]">
                            {"This beginner-friendly course covers everything from the basics of HTML and CSS to advanced JavaScript concepts. You'll learn to create responsive websites that look great on any device. By the end of the course, you'll have several real-world projects in your portfolio and a solid foundation in front-end development."}
                        </p>
                    </div>
                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                        <h6 className="font-bold">Feature: </h6>
                        {
                            feats.map((feature, idx) => (
                                <button key={idx} className="badge font-medium px-2  bg-[#151515] text-white rounded-full">
                                    {feature}
                                </button>
                            ))
                        }
                    </div>
                    <div className="">
                        <h6 className="font-bold">Instructors: </h6>
                        {
                            instructors.map((instructor, idx) => (
                                <Link to={instructor?.portfolio ? instructor.portfolio : ""} target="_blank" key={idx} className="btn mr-4 mt-3">
                                    <img className="w-8 h-8 object-cover rounded-full" src={instructor.image} alt="" />
                                    <p>{instructor.name}</p>
                                </Link>
                            ))
                        }
                    </div>
                    {/* Info */}
                    <div className="flex flex-wrap gap-3 md:gap-5">
                        <p><span className="font-bold">Level: </span>Beginner</p>
                        <p><span className="font-bold">Lessons: </span>12</p>
                        <p><span className="font-bold">Duration: </span>15-20 Weeks</p>
                        <p><span className="font-bold">Fee: </span>500 Tk</p>
                    </div>

                    <div >
                        <button className="btn secondary-btn w-full lg:w-auto">Enroll To Frontend Development</button>
                    </div>
                </div>
                <div className="w-1/3 bg-[#00a8e8] rounded-sm  hidden lg:block">
                    <img
                        className="rounded-sm relative right-3 bottom-3"
                        src="https://i.postimg.cc/DfCFkBr9/person-front-computer-working-html.jpg" alt="" />
                </div>
            </div>
        </section>
    );
};

export default CourseDetails;