import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Modal from '../components/Modal/Modal';
import { Toaster } from 'react-hot-toast';

const Root = () => {
    const { pathname } = useLocation()
    return (
        <>
            <nav>
                {
                    pathname !== "/register" && pathname !== "/signIn" &&
                    <Navbar />
                }
            </nav>
            <main>
                <Outlet />
                <Modal />
            </main>
            <footer>
                {
                    pathname !== "/register" && pathname !== "/signIn" &&
                    <Footer />
                }
            </footer>
            <Toaster />
        </>
    );
};

export default Root;