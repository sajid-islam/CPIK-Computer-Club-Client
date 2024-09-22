import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Modal from '../components/Modal/Modal';
import { Toaster } from 'react-hot-toast';

const Root = () => {
    return (
        <>
            <nav>
                <Navbar />
            </nav>
            <main>
                <Outlet />
                <Modal />
            </main>
            <footer>
                <Footer />
            </footer>
            <Toaster />
        </>
    );
};

export default Root;