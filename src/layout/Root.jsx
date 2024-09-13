import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Modal from '../components/Modal/Modal';

const Root = () => {
    return (
        <div>
            <Navbar/>
            <Outlet/>
            <Modal/>
            <Footer/>
        </div>
    );
};

export default Root;