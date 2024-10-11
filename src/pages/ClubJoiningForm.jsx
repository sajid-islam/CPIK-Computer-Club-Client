import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import useAxiosPublic from "../hooks/useAxiosPublic";
import { AuthContext } from "../context/AuthProvider";
import { useLocation, useNavigate } from "react-router-dom";

const ClubJoiningForm = () => {
    const axiosPublic = useAxiosPublic();
    const { user } = useContext(AuthContext);
    const [phone, setPhone] = useState();
    const navigate = useNavigate();
    const location = useLocation();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        if (phone === undefined || phone.length < 10 || phone.length > 14) {
            return toast.error("Invalid Phone Number");
        }
        const studentData = {
            department: data.department,
            semester: data.semester,
            boardRoll: data.boardRoll,
            phone: phone,
            bloodGroup: data.bloodGroup,
            birthday: data.birthday,
            currentAddress: data.currentAddress,
            permanentAddress: data.permanentAddress,
            facebookLink: data.facebookLink,
            accessRequests: "member",
            socialLinks: [
                {
                    facebook: data.facebookLink,
                },
            ],
        };
        console.log(studentData);
        axiosPublic
            .put(`/users/${user.email}`, studentData)
            .then((res) => {
                if (res.status === 201 && res.data.matchedCount > 0) {
                    toast.success("Student Details Submitted Successfully");
                    navigate(location.state ? location.state : "/");
                    console.log(res.data);
                }
            })
            .catch((err) => {
                console.error(err);
                toast.error(err.message);
            });
    };

    return (
        <div className="mt-10">
            <div className="flex flex-col items-center mt-10 px-6 py-8 mx-auto lg:py-0">
                <a
                    href="#"
                    className="flex flex-col md:flex-row justify-center gap-2 text-center items-center mb-6 text-xl md:text-2xl font-semibold text-gray-900"
                >
                    <img
                        className="w-10 h-10 mr-2 rounded-full"
                        src="https://i.ibb.co.com/7Gxtn93/club-profile.png"
                        alt="logo"
                    />
                    Be a Part of CPIK Computer Club
                </a>
                <div className="bg-white rounded-lg shadow border md:mt-0 md:w-2/4 xl:p-0">
                    <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                        <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl">
                            Grow Together, Succeed Together!
                        </h1>
                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="space-y-4 md:space-y-6"
                            action="#"
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                                <div>
                                    <label
                                        htmlFor="department"
                                        className="block mb-2 text-sm font-medium text-gray-900"
                                    >
                                        Department
                                        <span className="text-red-500">*</span>
                                    </label>

                                    <select
                                        {...register("department", {
                                            required:
                                                "Please select your department",
                                        })}
                                        name="department"
                                        defaultValue=""
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                                    >
                                        <option value="" disabled>
                                            Select Your Department
                                        </option>
                                        <option value="Computer Science and Technology">
                                            Computer Science and Technology
                                        </option>
                                        <option value="Civil">Civil</option>
                                        <option value="Electrical">
                                            Electrical
                                        </option>
                                        <option value="Electronics">
                                            Electronics
                                        </option>
                                        <option value="Mechanical">
                                            Mechanical
                                        </option>
                                    </select>

                                    {errors.department && (
                                        <span className="mt-2 ml-2 text-xs text-red-600">
                                            {errors.department.message}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <label
                                        htmlFor="semester"
                                        className="block mb-2 text-sm font-medium text-gray-900"
                                    >
                                        Semester
                                        <span className="text-red-500">*</span>
                                    </label>

                                    <select
                                        defaultValue=""
                                        name="semester"
                                        {...register("semester", {
                                            required:
                                                "Please select your semester",
                                        })}
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                                    >
                                        <option value="" disabled>
                                            Select Your Semester
                                        </option>
                                        <option value="1">1</option>
                                        <option value="2">2</option>
                                        <option value="3">3</option>
                                        <option value="4">4</option>
                                        <option value="5">5</option>
                                        <option value="6">6</option>
                                        <option value="7">7</option>
                                        <option value="8">8</option>
                                    </select>

                                    {errors.semester && (
                                        <span className="mt-2 ml-2 text-xs text-red-600">
                                            {errors.semester.message}
                                        </span>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="boardRoll"
                                        className="block mb-2 text-sm font-medium text-gray-900"
                                    >
                                        Board Roll{" "}
                                        <span className="text-red-500">*</span>{" "}
                                    </label>
                                    <div>
                                        <input
                                            type="number"
                                            name="boardRoll"
                                            placeholder="Enter your board roll"
                                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                                            {...register("boardRoll", {
                                                required:
                                                    "board roll is required",
                                                minLength: {
                                                    value: 6,
                                                    message:
                                                        "board roll must be 6 digits",
                                                },
                                                maxLength: {
                                                    value: 6,
                                                    message:
                                                        "board roll must be 6 digits",
                                                },
                                            })}
                                        />
                                    </div>

                                    {errors.boardRoll && (
                                        <span className="mt-2 ml-2 text-xs text-red-600">
                                            {errors.boardRoll.message}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <label
                                        htmlFor="phone"
                                        className="block mb-2 text-sm font-medium text-gray-900"
                                    >
                                        Phone Number{" "}
                                        <span className="text-red-500">*</span>{" "}
                                    </label>
                                    <div>
                                        <PhoneInput
                                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                                            placeholder="Enter your phone number"
                                            defaultCountry="BD"
                                            value={phone}
                                            onChange={setPhone}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label
                                        htmlFor="bloodGroup"
                                        className="block mb-2 text-sm font-medium text-gray-900"
                                    >
                                        Blood Group{" "}
                                        <span className="text-red-500">*</span>{" "}
                                    </label>
                                    <div>
                                        <select
                                            {...register("bloodGroup", {
                                                required:
                                                    "Please select your blood group",
                                            })}
                                            name="bloodGroup"
                                            defaultValue=""
                                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                                        >
                                            <option value="" disabled>
                                                Select Your Blood Group
                                            </option>
                                            <option value="B+">B+</option>
                                            <option value="B">B</option>
                                            <option value="A+">A+</option>
                                            <option value="A">A</option>
                                            <option value="AB+">AB+</option>
                                            <option value="AB">AB</option>
                                            <option value="O+">O+</option>
                                            <option value="O-">O-</option>
                                        </select>
                                    </div>

                                    {errors.bloodGroup && (
                                        <span className="mt-2 ml-2 text-xs text-red-600">
                                            {errors.bloodGroup.message}
                                        </span>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="birthday"
                                        className="block mb-2 text-sm font-medium text-gray-900"
                                    >
                                        Birthday
                                        <span className="text-red-500">*</span>{" "}
                                    </label>
                                    <div>
                                        <input
                                            type="date"
                                            name="birthday"
                                            placeholder="Enter your board roll"
                                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                                            {...register("birthday", {
                                                required:
                                                    "birthday is required",
                                            })}
                                        />
                                    </div>

                                    {errors.birthday && (
                                        <span className="mt-2 ml-2 text-xs text-red-600">
                                            {errors.birthday.message}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <label
                                        htmlFor="currentAddress"
                                        className="block mb-2 text-sm font-medium text-gray-900"
                                    >
                                        Current Address
                                        <span className="text-red-500">*</span>{" "}
                                    </label>
                                    <div>
                                        <input
                                            type="text"
                                            name="currentAddress"
                                            placeholder="Example: Khalispur, Khulna, Bangladesh"
                                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                                            {...register("currentAddress", {
                                                required:
                                                    "Current Address is required",
                                            })}
                                        />
                                    </div>

                                    {errors.currentAddress && (
                                        <span className="mt-2 ml-2 text-xs text-red-600">
                                            {errors.currentAddress.message}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <label
                                        htmlFor="permanentAddress"
                                        className="block mb-2 text-sm font-medium text-gray-900"
                                    >
                                        Permanent Address
                                        <span className="text-red-500">*</span>{" "}
                                    </label>
                                    <div>
                                        <input
                                            type="text"
                                            name="permanentAddress"
                                            placeholder="Example: Daulatpur, Khulna, Bangladesh"
                                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                                            {...register("permanentAddress", {
                                                required:
                                                    "Permanent Address is required",
                                            })}
                                        />
                                    </div>

                                    {errors.permanentAddress && (
                                        <span className="mt-2 ml-2 text-xs text-red-600">
                                            {errors.permanentAddress.message}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div>
                                <label
                                    htmlFor="facebookLink"
                                    className="block mb-2 text-sm font-medium text-gray-900"
                                >
                                    Facebook Link
                                </label>
                                <div>
                                    <input
                                        type="text"
                                        name="facebookLink"
                                        placeholder="Enter your facebook link"
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                                        {...register("facebookLink", {
                                            pattern: {
                                                value: /^(https?:\/\/)?(www\.)?facebook.com\/[a-zA-Z0-9(.?)?]/,
                                                message:
                                                    "Please enter a valid Facebook URL",
                                            },
                                        })}
                                    />
                                </div>

                                {errors.facebookLink && (
                                    <span className="mt-2 ml-2 text-xs text-red-600">
                                        {errors.facebookLink.message}
                                    </span>
                                )}
                            </div>
                            <button
                                type="submit"
                                className="w-full lg:w-auto primary-btn font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                            >
                                Join to Club
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClubJoiningForm;
