import Lottie from "lottie-react";
import ErrorAnimation from "../assets/Animation - 1726124373560.json";
import { Link } from "react-router-dom";

const ErrorPages = () => {
    return (
        <div>
            <div className="w-full h-[70vh] md:h-screen flex flex-col justify-center items-center space-y-5">
                <Lottie animationData={ErrorAnimation} />
                <button className="primary-btn text-white font-bold py-2 px-4 rounded">
                    <Link to="/">Back to Home</Link>
                </button>
            </div>
        </div>
    );
};

export default ErrorPages;
