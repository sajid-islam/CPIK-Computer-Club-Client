import ParticleImage, { forces } from "react-particle-image";
import coursesImg from "../assets/images/cropped-Logo-Long-Text.png";
import useWindowSize from "@rooks/use-window-size";
import { SiBookstack } from "react-icons/si";
import { BsCalendarWeekFill } from "react-icons/bs";
import useCoursesData from "../hooks/useCoursesData";
import { Link } from "react-router-dom";
import Loading from "../components/Loading/Loading";

const Courses = () => {
    const { courses, isPending } = useCoursesData();

    const particleOptions = {
        filter: ({ x, y, image }) => {
            // Get pixel
            const pixel = image.get(x, y);
            // Make a particle for this pixel if blue > 50 (range 0-255)
            return pixel.b > 50;
        },
        color: () => "#000",
    };
    const motionForce = (x, y) => {
        return forces.disturbance(x, y, 5);
    };
    const { innerWidth, innerHeight } = useWindowSize();

    const imageWidth = Math.min(innerWidth * 0.9, 640);
    const imageHeight = (innerHeight / 640) * 155;

    return (
        <>
            <header className="flex justify-center">
                <ParticleImage
                    src={coursesImg}
                    scale={0.55}
                    entropy={20}
                    maxParticles={4200}
                    particleOptions={particleOptions}
                    backgroundColor="#ffff"
                    mouseMoveForce={motionForce}
                    touchMoveForce={motionForce}
                    width={imageWidth}
                    height={imageHeight}
                />
            </header>

            <main className="px-5 md:px-10 lg:px-28">
                {/* Courses Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center items-center gap-10">
                    {isPending ? (
                        <Loading />
                    ) : (
                        courses.map((course) => (
                            <Link
                                to={`/courseDetails/${course._id}`}
                                key={course.course_id}
                                className="transition duration-100 border hover:shadow-xl min-h-[550px] flex flex-col"
                            >
                                <figure>
                                    <img
                                        src={course.image}
                                        alt={course.name + "image"}
                                    />
                                </figure>
                                <div className="p-5 space-y-3 flex-grow">
                                    <h4 className="text-[16px] text-[#747474] font-semibold flex items-center gap-2">
                                        {course.name}
                                        <div className="text-xs px-2 bg-[#00a8e8] text-white">
                                            NEW
                                        </div>
                                    </h4>
                                    <h2 className="card-title text-[22px]">
                                        {course.title}
                                    </h2>
                                    <p>{course.short_description}</p>
                                    <div className="flex-grow" />{" "}
                                    {/* This spacer ensures content area grows */}
                                </div>
                                <div className="card-actions pt-5 flex justify-around -mt-0 text-[#747474] mb-10">
                                    <div className="flex items-center gap-2">
                                        <SiBookstack
                                            size={23}
                                            className="text-[#00a8e8]"
                                        />
                                        {course.lessons} Lessons
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <BsCalendarWeekFill
                                            size={20}
                                            className="text-[#00a8e8]"
                                        />
                                        {course.duration}
                                    </div>
                                </div>
                            </Link>
                        ))
                    )}
                </div>
            </main>
        </>
    );
};

export default Courses;
