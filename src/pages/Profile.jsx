import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthProvider";
import Loading from "../components/Loading/Loading";
import axios from "axios";
import Swal from "sweetalert2";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import {
    EmailAuthProvider,
    reauthenticateWithCredential,
    sendEmailVerification,
    updateProfile,
    verifyBeforeUpdateEmail,
} from "firebase/auth";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { DataContext } from "../context/DataProvider";

const Profile = () => {
    const { user, logOut } = useContext(AuthContext);
    const { userProfileImage, setUserProfileImage } = useContext(DataContext);
    const [showPassword, setShowPassword] = useState(false);
    const [isProviderPassword, setIsProviderPassword] = useState(false);
    const axiosPrivate = useAxiosPrivate();

    useEffect(() => {
        user.providerData.map((provider) => {
            if (provider.providerId.includes("password")) {
                setIsProviderPassword(true);
            }
        });
    }, [user.providerData]);
    console.log(isProviderPassword);

    const handleImageUpdateOption = () => {
        document.getElementById("my_modal_2").showModal();
    };

    const handleUpdateImage = (e) => {
        e.preventDefault();
        const imageFile = e.target.files[0];

        if (!imageFile) {
            return toast.error("No image Selected");
        }

        const formData = new FormData();
        formData.append("file", imageFile);
        formData.append(
            "upload_preset",
            import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
        );
        formData.append(
            "cloud_name",
            import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
        );

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#002340",
            cancelButtonColor: "#d33",
            confirmButtonText: "Confirm!",
        }).then((result) => {
            if (result.isConfirmed) {
                axios
                    .post(
                        `https://api.cloudinary.com/v1_1/${
                            import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
                        }/image/upload`,
                        formData
                    )
                    .then((res) => {
                        if (res.data.url) {
                            updateProfile(user, {
                                photoURL: res.data.url,
                            });
                            axiosPrivate
                                .put(
                                    `/users/updateImage/${
                                        user.email
                                    }?image=${encodeURIComponent(res.data.url)}`
                                )
                                .then((res) => {
                                    if (res.data.matchedCount > 0) {
                                        toast.success(
                                            "Image Updated Successfully"
                                        );
                                    }
                                });
                            setUserProfileImage(res.data.url);
                        }
                    })
                    .catch((err) => {
                        toast.error(err.message);
                    });
            }
        });
    };
    const reauthenticateUser = (password) => {
        const credential = EmailAuthProvider.credential(user.email, password);
        return reauthenticateWithCredential(user, credential);
    };
    const handleUpdateInfo = async (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const name = e.target.name.value;

        if (!user.emailVerified) {
            return toast.error("Your account is not verified");
        }
        try {
            if (email !== user.email || name !== user.displayName) {
                if (isProviderPassword) {
                    await reauthenticateUser(e.target.password.value);
                }
                if (user.email !== email && isProviderPassword) {
                    await verifyBeforeUpdateEmail(user, email);
                    toast.success(
                        "A verification email has been sent to your new email address.",
                        {
                            duration: 5000,
                            icon: "📧",
                        }
                    );
                    await logOut();
                    toast.info(
                        "Please log in again after verifying your new email."
                    );
                }
                if (name !== user.displayName) {
                    await updateProfile(user, { displayName: name });
                    toast.success("Your name has been updated successfully");
                }
            } else {
                toast.error("Your name and email are the same as before");
            }
        } catch (err) {
            if (err.code === "auth/invalid-credential") {
                toast.error("Incorrect password. Please try again.");
            }
            console.error(err);
        }
    };

    const handleVerifyAccount = () => {
        sendEmailVerification(user)
            .then(() => {
                toast.success(
                    "A verification email has been sent to your inbox"
                );
            })
            .catch((err) => {
                console.error(err);
                toast.error(err.message);
            });
    };
    return (
        <>
            {user ? (
                <div className="px-5 md:px-20 lg:px-28 mt-10">
                    <div className="flex flex-col md:flex-row gap-10 items-center justify-center border-b-2 pb-10 ">
                        <div
                            onClick={handleImageUpdateOption}
                            className="overflow-hidden bg-cover rounded-full cursor-pointer w-48 h-48 group"
                            style={{
                                backgroundImage: `url(${
                                    userProfileImage
                                        ? userProfileImage
                                        : user.photoURL
                                })`,
                            }}
                        >
                            <label className="flex flex-col justify-end items-end w-full h-full px-8 py-4 transition-opacity duration-700 opacity-0 backdrop-blur-0 bg-gray-800/60 group-hover:opacity-100 hover:cursor-pointer">
                                <label className="mb-5 text-xl font-semibold text-white capitalize hover:cursor-pointer">
                                    Upload Image
                                </label>
                            </label>
                        </div>

                        {/* Image Upload option modal */}

                        <dialog id="my_modal_2" className="modal">
                            <div className="modal-box flex flex-col gap-2 ">
                                <Link to="/webcam" className="btn">
                                    Take a photo
                                </Link>
                                <form
                                    onChange={handleUpdateImage}
                                    onClick={() =>
                                        document
                                            .getElementById("my_modal_2")
                                            .close()
                                    }
                                >
                                    <label
                                        htmlFor="file-upload"
                                        className="btn w-full"
                                    >
                                        Choose from gallery
                                    </label>
                                    <input
                                        type="file"
                                        name="image"
                                        id="file-upload"
                                        hidden
                                    />
                                </form>
                            </div>
                            <form method="dialog" className="modal-backdrop">
                                <button>close</button>
                            </form>
                        </dialog>

                        <div className="text-center md:text-left md:border-l-2 md:pl-10">
                            <h3 className="text-3xl font-bold">
                                {user.displayName}
                            </h3>
                            <p>{user.email}</p>
                        </div>
                    </div>

                    <div></div>

                    {/* Account Settings */}
                    <div className="mt-10 border-b-2 pb-10">
                        <section className="max-w-4xl p-6 mx-auto bg-white rounded-md shadow-md border grid grid-cols-1 lg:grid-cols-2 justify-between items-center gap-10">
                            <div className="">
                                <h2 className="text-2xl font-semibold text-gray-700 capitalize">
                                    Update Your Profile
                                </h2>
                                <p className="text-[#737373] mt-4">
                                    Keep your profile up-to-date by editing your
                                    personal details here. You can update your
                                    name, email address, and password to ensure
                                    your account information stays current..
                                </p>
                            </div>

                            <form onSubmit={handleUpdateInfo}>
                                <div className="w-full space-y-4">
                                    <div>
                                        <label
                                            className="text-gray-700"
                                            htmlFor="username"
                                        >
                                            Username
                                        </label>
                                        <input
                                            id="name"
                                            type="text"
                                            name="username"
                                            defaultValue={user.displayName}
                                            className=" w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            className="text-gray-700 "
                                            htmlFor="emailAddress"
                                        >
                                            Email Address
                                        </label>
                                        <input
                                            id="emailAddress"
                                            type="email"
                                            name="email"
                                            disabled={!isProviderPassword}
                                            defaultValue={user.email}
                                            className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring"
                                        />
                                    </div>
                                    {isProviderPassword && (
                                        <div>
                                            <label
                                                className="text-gray-700 "
                                                htmlFor="emailAddress"
                                            >
                                                Password
                                            </label>
                                            <div className="relative">
                                                <input
                                                    id="password"
                                                    type={
                                                        showPassword
                                                            ? "text"
                                                            : "password"
                                                    }
                                                    name="password"
                                                    required={
                                                        isProviderPassword
                                                    }
                                                    className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring"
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
                                        </div>
                                    )}
                                </div>
                                <div className="flex gap-3 justify-end">
                                    <div className="flex justify-end mt-6">
                                        <button
                                            type="submit"
                                            className="btn primary-btn"
                                        >
                                            Save
                                        </button>
                                    </div>
                                    {!user.emailVerified && (
                                        <div className="flex justify-end mt-6">
                                            <button
                                                type="button"
                                                onClick={handleVerifyAccount}
                                                className="btn secondary-btn"
                                            >
                                                Verify Account
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </form>
                            <div></div>
                        </section>
                    </div>

                    {/* Delete user */}
                    {/* <div className="max-w-4xl mt-10  border border-red-400 p-6 mx-auto  rounded-md shadow-md  space-y-3">
                        <h2 className="text-2xl font-bold text-red-500">
                            Deleting Account
                        </h2>
                        <p className="text-red-400">
                            Deleting your account will remove all of your
                            information from our database. This cannot be
                            undone.
                        </p>
                        <div>
                            <label className="text-gray-700" htmlFor="delete">
                                To confirm this, type {`"DELETE"`}
                            </label>
                            <div className="flex flex-col md:flex-row  gap-5 items-center mt-1">
                                <input
                                    id="delete"
                                    type="text"
                                    className="w-full md:max-w-sm px-4 py-2  text-gray-700 bg-white border border-gray-200 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring"
                                />
                                <button className="btn w-full md:w-auto bg-red-500 hover:bg-red-400 text-white">
                                    Delete Account
                                </button>
                            </div>
                        </div>
                    </div> */}
                </div>
            ) : (
                <Loading />
            )}
        </>
    );
};

export default Profile;
