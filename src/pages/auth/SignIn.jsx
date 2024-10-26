import { Link, useLocation, useNavigate } from "react-router-dom";
import sideImg from "../../assets/images/undraw_my_app_re_gxtj.svg";
import { useForm } from "react-hook-form";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";
import toast from "react-hot-toast";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import Swal from "sweetalert2";
import GoogleLogin from "../../components/SocialAuthProvider/GoogleLogin";
import FacebookLogin from "../../components/SocialAuthProvider/FacebookLogin";

const SignIn = () => {
    const { user, logIn, resetPassword } = useContext(AuthContext);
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

    const handleForgotPassword = async () => {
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
    };

    useEffect(() => {
        if (user) {
            navigate(state ? state : "/");
        }
    }, [user, navigate, state]);
    
    return (
        <div className="flex justify-center items-center bg-secondary bg-[url('https://i.ibb.co.com/rsBqjVJ/sign-In-backround.png')] pt-5 min-h-screen bg-cover bg-center bg-no-repeat">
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

                    {/* social login */}
                    <GoogleLogin />
                    <FacebookLogin />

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
