import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";
import toast from "react-hot-toast";
import { deleteUser, updateProfile } from "firebase/auth";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import useAxiosPublic from "../../hooks/useAxiosPublic";

const Register = () => {
    const { createUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const axiosPublic = useAxiosPublic();
    const [loading, setLoading] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    useEffect(() => {
        if (
            errors.confirmPassword ||
            errors.password ||
            errors.email ||
            errors.name
        ) {
            setLoading(false);
        }
    }, [errors]);
    const onSubmit = async (data) => {
        if (data.password === data.confirmPassword) {
            createUser(data.email, data.password)
                .then((result) => {
                    if (result.user) {
                        const newUser = {
                            name: data.name,
                            email: data.email,
                            provider: result.user.providerData[0]?.providerId,
                        };
                        updateProfile(result.user, {
                            displayName: data.name,
                            photoURL: "https://i.postimg.cc/7LrfQXdQ/user.png",
                        });
                        axiosPublic
                            .post("/users", newUser)
                            .then((res) => {
                                if (res.status === 201) {
                                    toast.success("Registration Successfully");
                                    navigate("/");
                                }
                            })
                            .catch((err) => {
                                toast.error("Registration Failed, Try Again");
                                console.error(err);
                                deleteUser(result.user);
                                setLoading(false);
                            });
                    }
                })
                .catch((err) => {
                    console.error(err);
                    toast.error(err.message);
                    setLoading(false);
                });
        } else {
            toast.error("Confirm password not matched!");
        }
    };
    return (
        <div>
            <section className="bg-secondary bg-[url('https://i.postimg.cc/XqLkgVGd/webtheme.png')] pt-5 min-h-screen bg-cover bg-center bg-no-repeat">
                <div className="flex flex-col items-center justify-center  py-8 mx-auto  lg:py-0">
                    <a
                        href="#"
                        className="flex items-center mb-6 text-2xl font-semibold text-white"
                    >
                        <img
                            className="w-10 h-10 mr-2 rounded-full"
                            src="https://i.ibb.co.com/7Gxtn93/club-profile.png"
                            alt="logo"
                        />
                        CPIK Computer Club
                    </a>
                    <div className="bg-opacity-15 backdrop-blur-sm text-white rounded-lg shadow border border-gray-400/35 md:mt-0 md:w-2/4 xl:p-0">
                        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                            <h1 className="text-xl font-bold leading-tight tracking-tight text-white md:text-2xl">
                                Welcome 🎉!
                            </h1>

                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                className="space-y-4 md:space-y-6 "
                            >

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block mb-2 text-sm font-medium text-white"
                                        >
                                            Your Name{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>{" "}
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            id="name"
                                            className="bg-transparent border border-gray-300  placeholder-white placeholder-opacity-35  text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                                            placeholder="Jhon Doe"
                                            {...register("name", {
                                                required: true,
                                            })}
                                        />
                                        {errors.email && (
                                            <span className="mt-2 ml-2 text-xs text-red-600">
                                                Email is required
                                            </span>
                                        )}
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block mb-2 text-sm font-medium text-white"
                                        >
                                            Your email{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>{" "}
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            id="email"
                                            className="bg-transparent border border-gray-300  placeholder-white placeholder-opacity-35  text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                                            placeholder="name@company.com"
                                            {...register("email", {
                                                required: true,
                                            })}
                                        />
                                        {errors.email && (
                                            <span className="mt-2 ml-2 text-xs text-red-600">
                                                Email is required
                                            </span>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="password"
                                            className="block mb-2 text-sm font-medium text-white"
                                        >
                                            Password{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>{" "}
                                        </label>
                                        <div className="relative">
                                            <input
                                                type={
                                                    showPassword
                                                        ? "text"
                                                        : "password"
                                                }
                                                name="password"
                                                id="password"
                                                placeholder="••••••••"
                                                className="bg-transparent border border-gray-300  placeholder-white placeholder-opacity-35  text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                                                {...register("password", {
                                                    required: true,
                                                })}
                                            />
                                            <div
                                                onClick={() =>
                                                    setShowPassword(
                                                        !showPassword
                                                    )
                                                }
                                                className="absolute top-1/4 right-3 hover:cursor-pointer"
                                            >
                                                {showPassword ? (
                                                    <IoMdEyeOff size={20} />
                                                ) : (
                                                    <IoMdEye size={20} />
                                                )}
                                            </div>
                                        </div>

                                        {errors.password && (
                                            <span className="mt-2 ml-2 text-xs text-red-600">
                                                Password is required
                                            </span>
                                        )}
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="confirm-password"
                                            className="block mb-2 text-sm font-medium text-white"
                                        >
                                            Confirm password{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>{" "}
                                        </label>
                                        <div className="relative">
                                            <input
                                                type={
                                                    showPassword
                                                        ? "text"
                                                        : "password"
                                                }
                                                name="confirmPassword"
                                                id="confirm-password"
                                                placeholder="••••••••"
                                                className="bg-transparent border border-gray-300  placeholder-white placeholder-opacity-35  text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                                                {...register(
                                                    "confirmPassword",
                                                    { required: true }
                                                )}
                                            />
                                            <div
                                                onClick={() =>
                                                    setShowPassword(
                                                        !showPassword
                                                    )
                                                }
                                                className="absolute top-1/4 right-3 hover:cursor-pointer"
                                            >
                                                {showPassword ? (
                                                    <IoMdEyeOff size={20} />
                                                ) : (
                                                    <IoMdEye size={20} />
                                                )}
                                            </div>
                                        </div>
                                        {errors.confirmPassword && (
                                            <span className="mt-2 ml-2 text-xs text-red-600">
                                                Confirm Password is required
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <button
                                    onClick={() => setLoading(true)}
                                    type="submit"
                                    className="w-full lg:w-auto bg-white text-black font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                                >
                                    {loading ? (
                                        <div className="flex justify-center items-center gap-2">
                                            {" "}
                                            <span className="loading loading-spinner text-neutral w-4"></span>
                                            Loading
                                        </div>
                                    ) : (
                                        "Create an account"
                                    )}
                                </button>
                                <p className="text-sm font-light ">
                                    Already have an account?{" "}
                                    <Link
                                        to="/signIn"
                                        className="font-medium text-primary-600 hover:underline"
                                    >
                                        Login here
                                    </Link>
                                </p>
                            </form>

                            <div className="divider">OR</div>

                            <div className="flex flex-col lg:flex-row gap-5">
                                <a
                                    href="#"
                                    className="flex items-center justify-center mt-4 border-gray-400/30 transition-colors duration-300 transform border rounded-lg hover:bg-transparent w-full"
                                >
                                    <div className="px-4 py-2">
                                        <svg
                                            className="w-6 h-6"
                                            viewBox="0 0 40 40"
                                        >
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
                                    className="flex items-center justify-center mt-4 border-gray-400/30 transition-colors duration-300 transform border rounded-lg hover:bg-transparent w-full"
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
                                                <stop
                                                    offset="0"
                                                    stopColor="#2aa4f4"
                                                ></stop>
                                                <stop
                                                    offset="1"
                                                    stopColor="#007ad9"
                                                ></stop>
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
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Register;
