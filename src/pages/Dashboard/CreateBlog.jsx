import { useForm } from "react-hook-form";
import BreadCrumbs from "../../components/BreadCrumbs/BreadCrumbs";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useState } from "react";
import "./Dashboard.css";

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

    const [content, setContent] = useState("");
    console.log(content);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => console.log(data);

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
                                <ReactQuill
                                    className="custom-quill-editor"
                                    theme="snow"
                                    value={content}
                                    onChange={setContent}
                                />
                            </div>
                        </div>
                        <div className="h-[400px]  bg-[#f9f9fb] rounded-lg ">
                            <h4 className="bg-[#f2f2f4] text-xl font-medium px-5 py-2 rounded-tl-lg rounded-tr-lg">
                                Post Info
                            </h4>
                        </div>
                    </div>
                    <button type="submit" className="btn primary-btn mt-5  px-0 md:px-14 w-full md:w-auto">
                        Post
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateBlog;
