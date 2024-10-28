import { useForm } from "react-hook-form";
import BreadCrumbs from "../../components/BreadCrumbs/BreadCrumbs";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useEffect, useState } from "react";
import "./Dashboard.css";
import Select from "react-select";
import makeAnimated from "react-select/animated";

const CreateBlog = () => {
    const breadcrumbData = [
        {
            path: "/dashboard/dashboardHome",
            label: "Dashboard",
        },
        {
            path: "/dashboard/myBlogs",
            label: "Blogs",
        },
        {
            label: "Create Blog",
        },
    ];

    const categories = [
        { value: "chocolate", label: "Chocolate" },
        { value: "strawberry", label: "Strawberry" },
        { value: "vanilla", label: "Vanilla" },
    ];

    const animatedComponents = makeAnimated();

    // Content State
    const [content, setContent] = useState("");
    const [coverPhoto, setCoverPhoto] = useState("");
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedTags, setSelectedTags] = useState(null);
    console.log("tags",selectedCategory);

    // Error Handling State
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [coverPhotoError, setCoverPhotoError] = useState(false);
    const [contentError, setContentError] = useState(false);

    useEffect(() => {
        if (isSubmitted && !coverPhoto) {
            setCoverPhotoError(true);
        }
        if (content) {
            return setContentError(false);
        }
        if (isSubmitted && !content) {
            setContentError(true);
        }
    }, [coverPhoto, isSubmitted, content]);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log(data);
        data.content = content;
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setCoverPhoto(file);
            setCoverPhotoError(false);
        }
    };
    return (
        <div>
            <div>
                <h1 className="text-2xl font-semibold">Create Blog</h1>
                <BreadCrumbs breadcrumbData={breadcrumbData} />
            </div>

            <div>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div className="bg-[#f9f9fb] rounded-lg col-span-2">
                            <h4 className="bg-[#f2f2f4] text-xl font-medium px-5 py-2 rounded-tl-lg rounded-tr-lg">
                                Create Blog Post
                            </h4>

                            <div className="p-5 space-y-5">
                                <label className="form-control w-full">
                                    <div className="label">
                                        <span className="">Title</span>
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="What is your blog title?"
                                        className={`input input-bordered w-full ${
                                            errors.title && "input-error"
                                        }`}
                                        {...register("title", {
                                            required: "Title is required",
                                        })}
                                    />
                                    {errors.title && (
                                        <p className="text-red-500 mt-2 ml-2">
                                            {errors.title.message}
                                        </p>
                                    )}
                                </label>
                                <div>
                                    <label className="form-control w-full">
                                        <div className="label">
                                            <span className="">Content</span>
                                        </div>
                                    </label>
                                    <ReactQuill
                                        className="custom-quill-editor"
                                        theme="snow"
                                        value={content}
                                        onChange={setContent}
                                    />
                                    {contentError && (
                                        <p className="text-red-500 mt-2 ml-2">
                                            Content is required
                                        </p>
                                    )}
                                </div>
                                <div
                                    className={`border-2 border-dashed ${
                                        coverPhotoError && "border-red-500"
                                    } rounded-md p-5 flex flex-col items-center space-y-3`}
                                >
                                    <div className="flex items-center gap-5">
                                        <label
                                            htmlFor="cover-photo"
                                            className="btn secondary-btn px-5"
                                        >
                                            Upload File
                                        </label>
                                        {coverPhoto && (
                                            <button
                                                className="btn btn-error text-white px-5"
                                                onClick={() =>
                                                    setCoverPhoto("")
                                                }
                                            >
                                                Remove File
                                            </button>
                                        )}
                                    </div>
                                    <input
                                        type="file"
                                        name="cover-photo"
                                        id="cover-photo"
                                        onChange={handleImageChange}
                                        hidden
                                    />
                                    {coverPhoto && (
                                        <>
                                            <div className="text-center">
                                                <p>
                                                    <span className="font-semibold ">
                                                        File Name:
                                                    </span>{" "}
                                                    {coverPhoto.name}
                                                </p>
                                                <p>
                                                    <span className="font-semibold">
                                                        File Size:
                                                    </span>{" "}
                                                    {Math.ceil(
                                                        coverPhoto.size /
                                                            1000000
                                                    )}{" "}
                                                    MB
                                                </p>
                                            </div>
                                            <img
                                                src={URL.createObjectURL(
                                                    coverPhoto
                                                )}
                                                className="w-full h-64 object-cover rounded-md mt-5"
                                            />
                                        </>
                                    )}
                                    {coverPhotoError && (
                                        <p className="text-red-500 mt-2 ml-2">
                                            Cover Photo is required
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="bg-[#f9f9fb] rounded-lg ">
                            <h4 className="bg-[#f2f2f4] text-xl font-medium px-5 py-2 rounded-tl-lg rounded-tr-lg">
                                Post Info
                            </h4>
                            <div className="p-5 space-y-5">
                                <div>
                                    <label className="form-control w-full">
                                        <div className="label">
                                            <span className="">Publish Date</span>
                                        </div>
                                        <input
                                            type="date"
                                            disabled
                                            defaultValue={new Date().toISOString().split("T")[0]}
                                            className={`input input-bordered w-full rounded ${
                                                errors.date && "input-error"
                                            }`}
                                            {...register("date", {
                                                required: "Date is required",
                                            })}
                                        />
                                        {errors.date && (
                                            <p className="text-red-500 mt-2 ml-2">
                                                {errors.date.message}
                                            </p>
                                        )}
                                    </label>
                                </div>

                                <div>
                                    <label className="form-control w-full">
                                        <div className="label">
                                            <span className="">Category</span>
                                        </div>
                                    </label>
                                    <Select
                                        defaultInputValue={selectedCategory}
                                        onChange={setSelectedCategory}
                                        options={categories}
                                        components={animatedComponents}
                                        isClearable
                                        placeholder="Select Category"
                                    />
                                </div>
                                <div>
                                    <label className="form-control w-full">
                                        <div className="label">
                                            <span className="">Tags</span>
                                        </div>
                                    </label>
                                    <Select
                                        defaultInputValue={selectedTags}
                                        onChange={setSelectedTags}
                                        options={categories}
                                        components={animatedComponents}
                                        isMulti
                                        placeholder="Select Tags"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="btn primary-btn mt-5  px-0 md:px-14 w-full md:w-auto"
                        onClick={() => setIsSubmitted(true)}
                    >
                        Post
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateBlog;
