import { Link, useLocation, useNavigate } from "react-router-dom";
import sideImg from "../../assets/images/undraw_my_app_re_gxtj.svg";
import { useForm } from "react-hook-form";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";
import toast from "react-hot-toast";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import Swal from "sweetalert2";

const SignIn = () => {
    const { user,logIn, resetPassword } = useContext(AuthContext);
    const navigate = useNavigate();
    const { state } = useLocation();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        logIn(data.email, data.password)
            .then((result) => {
                if (result.user) {
                    toast.success("Login Successfully");
                    navigate(state ? state : "/");
                }
            })
            .catch((err) => {
                console.error(err);
                toast.error(err.message);
                setLoading(false);
            });
    };
    useEffect(() => {
        if (errors.password || errors.email) {
            setLoading(false);
        }
    }, [errors]);

const handleForgotPassword =async () => {
    const { value: email } = await Swal.fire({
        title: "Forgot password?",
        input: "email",
        inputLabel: "Your email address",
        inputPlaceholder: "Enter your email address",
        confirmButtonText: "Send",
        confirmButtonColor: "#002340",
        showCancelButton: true,
      });
      if (email) {
        resetPassword(email)
          .then(() => {
            Swal.fire({
              icon: "success",
              title: "Sent!",
              text: "Please check your email",
              showConfirmButton: false,
              timer: 3000,
            });
          })
          .catch((err) => {
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: err.message,
            });
          });
      }
}

    if (user) {
        return navigate("/");
    }
    return (
        <div className="flex justify-center items-center bg-[url('https://i.ibb.co.com/rsBqjVJ/sign-In-backround.png')] pt-5 min-h-screen bg-cover bg-center bg-no-repeat">
            <div className="flex items-center border border-gray-400/35 w-full max-w-sm mx-auto overflow-hidden backdrop-blur-sm bg-opacity-30 rounded-lg shadow-lg lg:max-w-4xl">
                <div className="hidden p-10 lg:block lg:w-1/2">
                    <img src={sideImg} alt="" />
                </div>

                <div className="w-full px-6 py-8 md:px-8 lg:w-1/2">
                    <div className="flex justify-center mx-auto">
                        <img
                            className="w-auto h-10 rounded-full sm:h-8"
                            src="https://i.ibb.co.com/7Gxtn93/club-profile.png"
                            alt=""
                        />
                    </div>

                    <p className="mt-3 text-xl text-center text-white">
                        Welcome back!
                    </p>

                    <a
                        href="#"
                        className="flex items-center justify-center mt-4 border-gray-400/30 text-white transition-colors duration-300 transform border rounded-lg "
                    >
                        <div className="px-4 py-2">
                            <svg className="w-6 h-6" viewBox="0 0 40 40">
                                <path
                                    d="M36.3425 16.7358H35V16.6667H20V23.3333H29.4192C28.045 27.2142 24.3525 30 20 30C14.4775 30 10 25.5225 10 20C10 14.4775 14.4775 9.99999 20 9.99999C22.5492 9.99999 24.8683 10.9617 26.6342 12.5325L31.3483 7.81833C28.3717 5.04416 24.39 3.33333 20 3.33333C10.7958 3.33333 3.33335 10.7958 3.33335 20C3.33335 29.2042 10.7958 36.6667 20 36.6667C29.2042 36.6667 36.6667 29.2042 36.6667 20C36.6667 18.8825 36.5517 17.7917 36.3425 16.7358Z"
                                    fill="#FFC107"
                                />
                                <path
                                    d="M5.25497 12.2425L10.7308 16.2583C12.2125 12.59 15.8008 9.99999 20 9.99999C22.5491 9.99999 24.8683 10.9617 26.6341 12.5325L31.3483 7.81833C28.3716 5.04416 24.39 3.33333 20 3.33333C13.5983 3.33333 8.04663 6.94749 5.25497 12.2425Z"
                                    fill="#FF3D00"
                                />
                                <path
                                    d="M20 36.6667C24.305 36.6667 28.2167 35.0192 31.1742 32.34L26.0159 27.975C24.3425 29.2425 22.2625 30 20 30C15.665 30 11.9842 27.2359 10.5975 23.3784L5.16254 27.5659C7.92087 32.9634 13.5225 36.6667 20 36.6667Z"
                                    fill="#4CAF50"
                                />
                                <path
                                    d="M36.3425 16.7358H35V16.6667H20V23.3333H29.4192C28.7592 25.1975 27.56 26.805 26.0133 27.9758C26.0142 27.975 26.015 27.975 26.0158 27.9742L31.1742 32.3392C30.8092 32.6708 36.6667 28.3333 36.6667 20C36.6667 18.8825 36.5517 17.7917 36.3425 16.7358Z"
                                    fill="#1976D2"
                                />
                            </svg>
                        </div>

                        <span className="w-5/6 px-4 py-3 font-bold text-center">
                            Sign in with Google
                        </span>
                    </a>
                    <a
                        href="#"
                        className="flex items-center justify-center mt-4 border-gray-400/30 text-white transition-colors duration-300 transform border rounded-lg "
                    >
                        <div className="px-4 py-2">
                            <svg
                                className="w-6 h-6"
                                xmlns="http://www.w3.org/2000/svg"
                                x="0px"
                                y="0px"
                                width="100"
                                height="100"
                                viewBox="0 0 48 48"
                            >
                                <linearGradient
                                    id="Ld6sqrtcxMyckEl6xeDdMa_uLWV5A9vXIPu_gr1"
                                    x1="9.993"
                                    x2="40.615"
                                    y1="9.993"
                                    y2="40.615"
                                    gradientUnits="userSpaceOnUse"
                                >
                                    <stop offset="0" stopColor="#2aa4f4"></stop>
                                    <stop offset="1" stopColor="#007ad9"></stop>
                                </linearGradient>
                                <path
                                    fill="url(#Ld6sqrtcxMyckEl6xeDdMa_uLWV5A9vXIPu_gr1)"
                                    d="M24,4C12.954,4,4,12.954,4,24s8.954,20,20,20s20-8.954,20-20S35.046,4,24,4z"
                                ></path>
                                <path
                                    fill="#fff"
                                    d="M26.707,29.301h5.176l0.813-5.258h-5.989v-2.874c0-2.184,0.714-4.121,2.757-4.121h3.283V12.46 c-0.577-0.078-1.797-0.248-4.102-0.248c-4.814,0-7.636,2.542-7.636,8.334v3.498H16.06v5.258h4.948v14.452 C21.988,43.9,22.981,44,24,44c0.921,0,1.82-0.084,2.707-0.204V29.301z"
                                ></path>
                            </svg>
                        </div>

                        <span className="w-5/6 px-4 py-3 font-bold text-center">
                            Sign in with Facebook
                        </span>
                    </a>

                    <div className="flex items-center justify-between mt-4">
                        <span className="w-1/5 border-b lg:w-1/4"></span>

                        <a
                            href="#"
                            className="text-xs text-center text-white uppercase hover:underline"
                        >
                            or login with email
                        </a>

                        <span className="w-1/5 border-b lg:w-1/4"></span>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mt-4">
                            <label
                                className="block mb-2 text-sm font-medium text-white"
                                htmlFor="LoggingEmailAddress"
                            >
                                Email Address
                            </label>
                            <input
                                id="LoggingEmailAddress"
                                className="block w-full px-4 py-2 text-white bg-transparent border rounded-lg focus:border-blue-400 focus:ring-opacity-40 focus:outline-none focus:ring focus:ring-blue-300"
                                placeholder="jhon@example.com"
                                type="email"
                                name="email"
                                {...register("email", { required: true })}
                            />
                            {errors.email && (
                                <span className="text-xs ml-2 mt-2 text-red-600">
                                    This filed is required.
                                </span>
                            )}
                        </div>

                        <div className="mt-4">
                            <div className="flex justify-between">
                                <label
                                    className="block mb-2 text-sm font-medium text-white"
                                    htmlFor="loggingPassword"
                                >
                                    Password
                                </label>
                                <a
                                    onClick={handleForgotPassword}
                                    className="text-xs text-white hover:underline hover:cursor-pointer"
                                >
                                    Forget Password?
                                </a>
                            </div>
                            <div className="relative">
                                <input
                                    id="loggingPassword"
                                    className="block w-full px-4 py-2 text-white bg-transparent border rounded-lg focus:border-blue-400 focus:ring-opacity-40 focus:outline-none focus:ring focus:ring-blue-300"
                                    placeholder="••••••••"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    {...register("password", {
                                        required: true,
                                    })}
                                />
                                <div
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="absolute top-1/4 text-white right-3 hover:cursor-pointer"
                                >
                                    {showPassword ? (
                                        <IoMdEyeOff size={20} />
                                    ) : (
                                        <IoMdEye size={20} />
                                    )}
                                </div>
                            </div>
                            {errors.password && (
                                <span className="text-xs ml-2 mt-2 text-red-600">
                                    This filed is required.
                                </span>
                            )}
                        </div>

                        <div className="mt-6">
                            <button
                                onClick={() => setLoading(true)}
                                type="submit"
                                className="w-full px-6 py-3 text-sm font-medium tracking-wide capitalize transition-colors duration-300 transform bg-white text-black rounded-lg focus:outline-none focus:ring focus:ring-gray-300 focus:ring-opacity-50"
                            >
                                {loading ? (
                                    <div className="flex justify-center items-center gap-2">
                                        {" "}
                                        <span className="loading loading-spinner text-neutral w-4"></span>
                                        Loading
                                    </div>
                                ) : (
                                    "Sign In"
                                )}
                            </button>
                        </div>
                    </form>

                    <div className="text-center mt-4">
                        <p className="text-sm font-light text-white">
                            {"Don't have an account? "}
                            <Link
                                to="/register"
                                className="font-medium text-primary-600 hover:underline"
                            >
                                Register Here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignIn;
