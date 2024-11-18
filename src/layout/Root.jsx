import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Modal from "../components/Modal/Modal";
import { Toaster } from "react-hot-toast";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const Root = () => {
    const { pathname } = useLocation();
    const [isAnimationComplete, setIsAnimationComplete] = useState(false);

    // Trigger animation on page load and hide it after duration
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsAnimationComplete(true);
        }, 3000); // Match the animation duration (1.5s)

        return () => clearTimeout(timer); // Cleanup the timer
    }, []);

    const loadingContainerVariants = {
        hidden: { opacity: 0, scale: 1.2 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 1,
                ease: "easeInOut",
            },
        },
        exit: {
            opacity: 0,
            scale: 0.8,
            transition: {
                duration: 0.8,
                ease: "easeInOut",
            },
        },
    };

    const textVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                delay: 1,
                duration: 1,
                ease: "easeOut",
            },
        },
    };
    return (
        <>
            <AnimatePresence>
                {!isAnimationComplete && (
                    <motion.div
                        className="fixed top-0 left-0 w-full h-full bg-white flex flex-col justify-center items-center"
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={loadingContainerVariants}
                    >
                        {/* Logo Animation */}
                        <motion.div
                            style={{
                                width: "80px",
                                height: "80px",
                                backgroundColor: "#00a8e8",
                                borderRadius: "50%",
                            }}
                            animate={{
                                rotate: [0, 360],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                        />

                        {/* Text Animation */}
                        <motion.h1
                            className="mt-4 text-gray-700 font-bold text-lg"
                            variants={textVariants}
                        >
                            CPIK COMPUTER CLUB
                        </motion.h1>
                    </motion.div>
                )}
            </AnimatePresence>
            {isAnimationComplete && (
                <div>
                    <nav>
                        {pathname !== "/register" && pathname !== "/signIn" && (
                            <Navbar />
                        )}
                    </nav>
                    <main>
                        <Outlet />
                        <Modal />
                    </main>
                    <footer>
                        {pathname !== "/register" &&
                            pathname !== "/signIn" &&
                            pathname !== "/webcam" && <Footer />}
                    </footer>
                    <Toaster />
                </div>
            )}
        </>
    );
};

export default Root;
