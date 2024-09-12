import { useEffect, useState } from "react";

const Banner = () => {

    const [showModal, setShowModal] = useState(false)

    useEffect(()=>{
        const timer = setTimeout(()=>{
            setShowModal(true)
        },2000)
        return ()=> clearTimeout(timer)
    },[])

    const handleHideModal = () => setShowModal(false)

    return (
        <>
            <section className="mt-10 flex flex-col md:flex-row justify-center items-center gap-10">
                <div className="order-2 md:order-1 md:w-1/2">
                    <h2 className="responsive-title font-semibold">Empowering Tech Minds</h2>
                    <p className="text-lg mt-4">Our mission is to foster <span className="font-semibold">innovation</span> and <span className="font-semibold">collaboration</span> among students passionate about technology and computer science.</p>
                    <button className="btn w-full md:w-auto mt-5 primary-btn">Contact Us</button>

                </div>
                <div className="flex-1 order-1 md:order-2">
                    <img
                        className="rounded-2xl"
                        src="https://i.ibb.co.com/SfQvDmX/Blue-Modern-Business-Facebook-Cover.png" alt="banner.png" />
                </div>
            </section>
            {/* Modal */}
            {
                showModal &&
                <section>
                    <dialog className="modal modal-open">
                        <div className="modal-box">
                            <div method="dialog">

                                <button onClick={handleHideModal} className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                            </div>
                            <h3 className="font-bold text-2xl mt-5 text-center">New Courses Launched 😃!</h3>
                            <ul className="list-disc pl-5 mt-4 text-lg space-y-2">
                                <li><span className="font-semibold">Frontend Development </span>- Learn how to build beautiful, responsive websites using HTML, CSS, and JavaScript.</li>
                                <li><span className="font-semibold">Web Design </span>- Master the art of creating visually appealing and user-friendly web interfaces.</li>
                            </ul>
                            <button className="w-full btn mt-5 bg-[#0493d0] text-white hover:bg-[#00a8e8]">Enroll Now</button>
                            <button className="w-full btn mt-5 bg-[#0493d0] text-white hover:bg-[#00a8e8]">Enroll Now</button>
                            <button className="w-full btn mt-5 bg-[#0493d0] text-white hover:bg-[#00a8e8]">Enroll Now</button>
                            <button className="w-full btn mt-5 bg-[#0493d0] text-white hover:bg-[#00a8e8]">Enroll Now</button>
                            <button className="w-full btn mt-5 bg-[#0493d0] text-white hover:bg-[#00a8e8]">Enroll Now</button>
                        </div>
                    </dialog>
                </section>
            }
        </>
    );
};

export default Banner;