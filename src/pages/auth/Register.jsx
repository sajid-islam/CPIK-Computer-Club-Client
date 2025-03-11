import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";
import toast from "react-hot-toast";
import { deleteUser, updateProfile } from "firebase/auth";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import GoogleLogin from "../../components/SocialAuthProvider/GoogleLogin";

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
                                <div className="w-1/2">
                                    <GoogleLogin />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Register;
