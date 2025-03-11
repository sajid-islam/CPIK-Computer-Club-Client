import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { Toaster } from "react-hot-toast";

const Root = () => {
    const { pathname } = useLocation();

    return (
        <>
            <div>
                <nav>
                    {pathname !== "/register" && pathname !== "/signIn" && (
                        <Navbar />
                    )}
                </nav>
                <main>
                    <Outlet />
                </main>
                <footer>
                    {pathname !== "/register" &&
                        pathname !== "/signIn" &&
                        pathname !== "/webcam" && <Footer />}
                </footer>
                <Toaster />
            </div>
        </>
    );
};

export default Root;
