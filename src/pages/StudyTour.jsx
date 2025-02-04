import CountUp from "react-countup";
import { FaLocationDot } from "react-icons/fa6";
import line from "/curvedLine.svg";
import { FaBangladeshiTakaSign } from "react-icons/fa6";
import { IoAddCircle } from "react-icons/io5";
import useUserRole from "../hooks/useUserRole";
import AddTourCollectionModal from "../components/AddTourCollectionModal/AddTourCollectionModal";

const StudyTour = () => {
    const { userRole } = useUserRole();
    return (
        <div className="px-5 md:px-10  mt-10 max-w-7xl mx-auto">
            <section className="flex flex-col md:flex-row items-center justify-center gap-10">
                <div className="text-center text-black">
                    <h3 className="text-4xl font-semibold">
                        {" "}
                        Total Collection
                    </h3>
                    <p className="text-7xl font-bold mt-2">
                        <CountUp end={35000} duration={10} />
                    </p>
                </div>
                <div className="divider lg:divider-horizontal">
                    {Math.round((35000 / 135000) * 100)}%
                </div>

                <div className="text-center text-black">
                    <h3 className="text-4xl font-semibold">Goal</h3>
                    <p className="text-7xl font-bold mt-2 text-green-400">
                        135,000
                    </p>
                </div>
            </section>

            <section className="mt-32 flex flex-col-reverse md:flex-row gap-10 justify-around items-center">
                <div className="text-center md:text-left">
                    <div className="flex gap-2 text-3xl font-bold items-center justify-center md:justify-start">
                        <FaLocationDot /> SYLHET •{" "}
                        <div className="relative">
                            <p className="text-primary">JAFLONG</p>
                            <div className="absolute top-6 w-40 -left-2">
                                <img className="" src={line} alt="" />
                            </div>
                        </div>
                    </div>
                    <div className="ml-9 mt-7 space-y-2">
                        <p className="text-2xl font-medium">
                            Computer Science and Technology
                        </p>
                        <p className="text-2xl font-medium">11 February 2025</p>
                    </div>
                </div>
                <div className="relative w-[300px] h-[150px] lg:h-[250px]">
                    {/* Left Image */}
                    <img
                        src="https://i.postimg.cc/v8PXnPWN/Zuflong.jpg"
                        className="absolute top-0 left-0 w-[100px] lg:w-[200px] h-[150px] lg:h-[250px] rounded-lg shadow-lg transform rotate-[-10deg] z-10 object-cover"
                        alt="Left Image"
                    />

                    {/* Center Image */}
                    <img
                        src="https://i.postimg.cc/gj0D5RPs/sylhet-sidebar.jpg"
                        className="absolute top-0 left-[100px] w-[100px] lg:w-[200px] h-[150px] lg:h-[250px] rounded-lg shadow-xl z-20"
                        alt="Center Image"
                    />

                    {/* Right Image */}
                    <img
                        src="https://i.postimg.cc/5N6gSwgN/Agun-Pahar.jpg"
                        className="absolute top-0 left-[200px] w-[100px] lg:w-[200px] h-[150px] lg:h-[250px] rounded-lg shadow-lg transform rotate-[10deg] z-10 object-cover"
                        alt="Right Image"
                    />
                </div>
            </section>
            <section className="mt-32">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d1694737.5674005267!2d89.56055237877847!3d23.543039223664195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x39ff9071cb47152f%3A0xf04b212290718952!2sKhulna!3m2!1d22.8373287!2d89.54004719999999!4m5!1s0x375043dbaec3592d%3A0xb2ae3447c6dd25bd!2sJaflong%20Zero%20Point%2C%20Jaflong%20793109!3m2!1d25.182294499999998!2d92.0178976!5e1!3m2!1sen!2sbd!4v1738506763658!5m2!1sen!2sbd"
                    className="w-full"
                    height="500"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </section>
            {(userRole.role === "cashier" || userRole.role === "admin") && (
                <section
                    onClick={() =>
                        document.getElementById("my_modal_3").showModal()
                    }
                    className="fixed bottom-10 right-4 md:right-10 lg:right-16 cursor-pointer z-30"
                >
                    <div className="bg-secondary w-fit p-3 rounded-full text-white relative">
                        <FaBangladeshiTakaSign size={30} />
                        <div className="absolute top-2 left-6 text-white font-bold">
                            <IoAddCircle size={20} />
                        </div>
                    </div>
                </section>
            )}
            <AddTourCollectionModal/>
        </div>
    );
};

export default StudyTour;
