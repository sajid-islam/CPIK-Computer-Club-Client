import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Modal = () => {
    const [showModal, setShowModal] = useState(false);
    const {pathname} = useLocation();

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowModal(true);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    const handleHideModal = () => setShowModal(false);
    return (
        <div>
            {(showModal && pathname === "/") && (
                <section>
                    <dialog className="modal modal-open">
                        <div className="modal-box">
                            <div method="dialog">
                                <button
                                    onClick={handleHideModal}
                                    className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                                >
                                    ✕
                                </button>
                            </div>
                            <h3 className="font-bold text-2xl mt-5 text-center">
                                New Courses Launched 😃!
                            </h3>
                            <ul className="list-disc pl-5 mt-4 text-lg space-y-2">
                                <li>
                                    <span className="font-semibold">
                                        Frontend Development{" "}
                                    </span>
                                    - Learn how to build beautiful, responsive
                                    websites using HTML, CSS, and JavaScript.
                                </li>
                                <li>
                                    <span className="font-semibold">
                                        Web Design{" "}
                                    </span>
                                    - Master the art of creating visually
                                    appealing and user-friendly web interfaces.
                                </li>
                            </ul>
                            <Link
                                onClick={handleHideModal}
                                to="/courses"
                                className="w-full btn mt-5 bg-primary text-white hover:bg-primary/90"
                            >
                                View More
                            </Link>
                        </div>
                    </dialog>
                </section>
            )}
        </div>
    );
};

export default Modal;
