import { Link, useLocation, useParams } from "react-router-dom";
import BreadCrumbs from "../components/BreadCrumbs/BreadCrumbs";
import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../hooks/useAxiosPublic";
import Loading from "../components/Loading/Loading";
import { useEffect, useState } from "react";

const CourseDetails = () => {
    const { id } = useParams();
    const { pathname } = useLocation();

    const breadcrumbData = [
        { path: "/", label: "Home" },
        { path: "/courses", label: "Courses" },
        { label: "Course Details" },
    ];

    const [waitData, setWaitData] = useState(true);

    useEffect(() => {
        const timeOut = setTimeout(() => {
            setWaitData(false);
        }, 2000);
        return () => clearTimeout(timeOut);
    }, []);

    const AxiosPublic = useAxiosPublic();
    const { data: course = [], isPending } = useQuery({
        queryKey: ["coursesDetails"],
        queryFn: async () => {
            const res = await AxiosPublic(`/courses/${id}`);
            return res.data;
        },
    });
    console.log(course.instructors);
    if (isPending || waitData) {
        return <Loading />;
    }
    return (
        <section className="px-5 md:px-10 lg:px-28 mt-10">
            <div className="w-full bg-[#f6f6f6] py-10 px-5 md:px-20 rounded-md flex flex-col lg:flex-row items-center gap-10 ">
                <div className="flex-1 space-y-5">
                    <BreadCrumbs breadcrumbData={breadcrumbData} />

                    {/* Title */}
                    <div className="space-y-3">
                        <h1 className="text-4xl font-bold">{course.name} {"(Demo)"}</h1>
                        <p className="text-[#747474]">{course.description}</p>
                    </div>
                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                        <h6 className="font-bold">Feature: </h6>
                        {course.features?.map((feature, idx) => (
                            <button
                                key={idx}
                                className="badge font-medium px-2  bg-[#151515] text-white rounded-full"
                            >
                                {feature}
                            </button>
                        ))}
                    </div>
                    <div className="">
                        <h6 className="font-bold">Instructors: </h6>
                        <div className="flex gap-4">
                            {course?.instructors?.map((instructor, idx) => (
                                <div key={idx}>
                                    {instructor.portfolio ? (
                                        <Link
                                            to={
                                                instructor?.portfolio
                                                    ? instructor.portfolio
                                                    : pathname
                                            }
                                            target="_blank"
                                            key={idx}
                                            className="btn  mt-3"
                                        >
                                            <img
                                                className="w-8 h-8 object-cover rounded-full border border-primary"
                                                src={instructor.image}
                                                alt=""
                                            />
                                            <p>{instructor.name}</p>
                                        </Link>
                                    ) : (
                                        <Link className="btn  mt-3">
                                            <img
                                                className="w-8 h-8 object-cover rounded-full border border-primary"
                                                src={instructor.image}
                                                alt=""
                                            />
                                            <p>{instructor.name}</p>
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                    {/* Info */}
                    <div className="flex flex-wrap gap-3 md:gap-5">
                        <p>
                            <span className="font-bold">Level: </span>
                            {course.level}
                        </p>
                        <p>
                            <span className="font-bold">Lessons: </span>
                            {course.lessons}
                        </p>
                        <p>
                            <span className="font-bold">Duration: </span>
                            {course.duration} Weeks
                        </p>
                        <p>
                            <span className="font-bold">Fee: </span>
                            {course.fee} Tk
                        </p>
                    </div>

                    <div>
                        <button className="btn secondary-btn w-full lg:w-auto">
                            Enroll To {course.name}
                        </button>
                    </div>
                </div>

                <div className="w-1/3 bg-primary rounded-sm  hidden lg:block course-details-img">
                    <img
                        className="rounded-sm relative right-2 bottom-2 border-4 border-black course-details-img"
                        src={course.image}
                        alt=""
                    />
                </div>
            </div>
        </section>
    );
};

export default CourseDetails;
