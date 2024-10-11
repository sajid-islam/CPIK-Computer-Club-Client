import Lottie from "lottie-react";
import aboutAnimation from "../../assets/Animation - 1726069901932.json";

const AboutClub = () => {
    return (
        <>
            <section className="mt-20">
                <div className="flex flex-col lg:flex-row justify-between items-center gap-10 mt-10">
                    <div className="w-full md:w-96">
                        <Lottie animationData={aboutAnimation} />
                    </div>
                    <div className="lg:w-2/3">
                        <h3 className="responsive-title font-bold mb-6">
                            CPIK Computer Club
                        </h3>
                        <div className="text-[#737373]">
                            <p className="text-lg mb-4">
                                At CPIK Computer Club, our mission is to empower
                                students with the knowledge and skills to excel
                                in the field of technology and computer science.
                                We foster a collaborative environment where
                                innovation thrives.
                            </p>
                            <p className="text-lg mb-4">
                                Our core motive is to blend coding with
                                creativity and fun. We believe that learning
                                should be as enjoyable as it is educational.
                                Through engaging workshops, interactive
                                projects, and hands-on experiences, we aim to
                                inspire students to create meaningful content
                                and push the boundaries of technology.
                            </p>
                            <p className="text-lg">
                                Join us as we explore new technologies, solve
                                exciting challenges, and have fun while coding.
                                At CPIK Computer Club, it is all about turning
                                ideas into reality and making learning a
                                delightful adventure!
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default AboutClub;
