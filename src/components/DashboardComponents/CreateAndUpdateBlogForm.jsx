import { useForm } from "react-hook-form";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useEffect, useState } from "react";
import "../../pages/Dashboard/Dashboard.css";
import Select from "react-select";
import makeAnimated from "react-select/animated";
import PropTypes from "prop-types";

const CreateAndUpdateBlogForm = ({ handlePostBlog }) => {
    // Blog categories for selection
    const categories = [
        { value: "chocolate", label: "Chocolate" },
        { value: "strawberry", label: "Strawberry" },
        { value: "vanilla", label: "Vanilla" },
    ];

    const animatedComponents = makeAnimated();

    // States for form data
    const [content, setContent] = useState("");
    const [coverPhoto, setCoverPhoto] = useState("");
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedTags, setSelectedTags] = useState(null);

    // States for managing error messages
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [coverPhotoError, setCoverPhotoError] = useState(false);
    const [contentError, setContentError] = useState(false);
    const [categoryError, setCategoryError] = useState(false);
    const [tagsError, setTagsError] = useState(false);

    useEffect(() => {
        // Clear errors when valid data is entered
        if (content) setContentError(false);
        if (selectedCategory) setCategoryError(false);
        if (selectedTags) setTagsError(false);

        // Set errors when form is submitted with missing fields
        if (isSubmitted && !coverPhoto) setCoverPhotoError(true);
        if (isSubmitted && !content) setContentError(true);
        if (isSubmitted && !selectedCategory) setCategoryError(true);
        if (isSubmitted && !selectedTags) setTagsError(true);
    }, [coverPhoto, isSubmitted, content, selectedCategory, selectedTags]);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    // Handle form submission
    const onSubmit = (data) => {
        let tags = selectedTags.map((tag) => tag.value);
        const blogData = {
            title: data.title,
            content: content,
            coverPhoto: coverPhoto,
            category: selectedCategory.value,
            tags: tags,
        };
        handlePostBlog(blogData); // Post blog data to parent component
    };

    // Handle cover photo selection
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setCoverPhoto(file);
            setCoverPhotoError(false);
        }
    };

    return (
        <div className="mb-10">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="bg-[#f9f9fb] rounded-lg col-span-2">
                        <h4 className="bg-[#f2f2f4] text-xl font-medium px-5 py-2 rounded-tl-lg rounded-tr-lg">
                            Create Blog Post
                        </h4>

                        <div className="p-5 space-y-5">
                            {/* Title input */}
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

                            {/* Blog content editor */}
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

                            {/* Cover photo upload */}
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
                                            onClick={() => setCoverPhoto("")}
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
                                                    coverPhoto.size / 1000000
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

                    {/* Post info fields */}
                    <div className="bg-[#f9f9fb] rounded-lg ">
                        <h4 className="bg-[#f2f2f4] text-xl font-medium px-5 py-2 rounded-tl-lg rounded-tr-lg">
                            Post Info
                        </h4>
                        <div className="p-5 space-y-5">
                            <div>
                                {/* Publish date */}
                                <label className="form-control w-full">
                                    <div className="label">
                                        <span className="">Publish Date</span>
                                    </div>
                                    <input
                                        type="date"
                                        disabled
                                        defaultValue={
                                            new Date()
                                                .toISOString()
                                                .split("T")[0]
                                        }
                                        className={`input input-bordered w-full rounded `}
                                        {...register("date")}
                                    />
                                </label>
                            </div>

                            {/* Category selector */}
                            <div>
                                <label className="form-control w-full">
                                    <div className="label">
                                        <span className="">Category</span>
                                    </div>
                                </label>
                                <Select
                                    defaultInputValue={""}
                                    onChange={setSelectedCategory}
                                    options={categories}
                                    components={animatedComponents}
                                    isClearable
                                    placeholder="Select Category"
                                />
                                {categoryError && (
                                    <p className="text-red-500 mt-2 ml-2">
                                        Category is required
                                    </p>
                                )}
                            </div>

                            {/* Tags selector */}
                            <div>
                                <label className="form-control w-full">
                                    <div className="label">
                                        <span className="">Tags</span>
                                    </div>
                                </label>
                                <Select
                                    defaultInputValue={""}
                                    onChange={setSelectedTags}
                                    options={categories}
                                    components={animatedComponents}
                                    isMulti
                                    placeholder="Select Tags"
                                />
                                {tagsError && (
                                    <p className="text-red-500 mt-2 ml-2">
                                        Tags are required
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Submit button */}
                <button
                    type="submit"
                    className="btn primary-btn mt-5  px-0 md:px-14 w-full md:w-auto"
                    onClick={() => setIsSubmitted(true)}
                >
                    Post
                </button>
            </form>
        </div>
    );
};

export default CreateAndUpdateBlogForm;

CreateAndUpdateBlogForm.propTypes = {
    handlePostBlog: PropTypes.func,
};
