import Lottie from "lottie-react";
import Error from "../../public/Animation - 1726124373560.json";
import { Link } from "react-router-dom";

const ErrorPages = () => {
  return (
    <div>
      <div className="w-full h-[70vh] md:h-screen flex flex-col justify-center items-center space-y-5">
        <Lottie animationData={Error} />
        <button className="primary-btn hover:bg-[#00a8e8] text-white font-bold py-2 px-4 rounded">
          <Link to="/">Back to Home</Link>
        </button>
      </div>
      <img src="" alt="" />
    </div>
  );
};

export default ErrorPages;
