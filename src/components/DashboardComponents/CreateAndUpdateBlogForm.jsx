import { useForm } from "react-hook-form";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useEffect, useState } from "react";
import "../../pages/Dashboard/Dashboard.css";
import CreatableSelect from "react-select/creatable";
import makeAnimated from "react-select/animated";
import PropTypes from "prop-types";
import axios from "axios";
import slugify from "slugify";

const CreateAndUpdateBlogForm = ({
    handlePostBlog,
    uploading,
    setUploading,
    uploaded,
}) => {
    // Blog categories for selection
    const categories = [
        { value: "programming", label: "Programming" },
        { value: "web-development", label: "Web Development" },
        { value: "mobile-development", label: "Mobile Development" },
        { value: "data-science", label: "Data Science" },
        { value: "machine-learning-ai", label: "Machine Learning & AI" },
        { value: "cybersecurity", label: "Cybersecurity" },
        { value: "open-source", label: "Open Source" },
        { value: "software-engineering", label: "Software Engineering" },
        { value: "devops", label: "DevOps" },
        { value: "ui-ux-design", label: "UI/UX Design" },
        { value: "technology-trends", label: "Technology Trends" },
        { value: "project-highlights", label: "Project Highlights" },
        { value: "career-advice", label: "Career Advice" },
        { value: "events-workshops", label: "Events & Workshops" },
        { value: "club-announcements", label: "Club Announcements" },
        { value: "coding-tutorials", label: "Coding Tutorials" },
        { value: "hardware", label: "Hardware" },
        { value: "cloud-computing", label: "Cloud Computing" },
        { value: "networking", label: "Networking" },
        { value: "robotics", label: "Robotics" },
        { value: "game-development", label: "Game Development" },
        { value: "internships-jobs", label: "Internships & Jobs" },
    ];

    const tags = [
        // Programming Languages
        { value: "javascript", label: "JavaScript" },
        { value: "python", label: "Python" },
        { value: "java", label: "Java" },
        { value: "c++", label: "C++" },
        { value: "c-sharp", label: "C#" },
        { value: "ruby", label: "Ruby" },
        { value: "php", label: "PHP" },
        { value: "typescript", label: "TypeScript" },
        { value: "swift", label: "Swift" },
        { value: "go", label: "Go" },
        { value: "kotlin", label: "Kotlin" },
        { value: "rust", label: "Rust" },

        // Web Development
        { value: "frontend", label: "Frontend" },
        { value: "backend", label: "Backend" },
        { value: "full-stack", label: "Full Stack" },
        { value: "html", label: "HTML" },
        { value: "css", label: "CSS" },
        { value: "react", label: "React" },
        { value: "angular", label: "Angular" },
        { value: "vue", label: "Vue" },
        { value: "nodejs", label: "Node.js" },
        { value: "express", label: "Express" },
        { value: "nextjs", label: "Next.js" },
        { value: "gatsby", label: "Gatsby" },
        { value: "sass", label: "SASS" },
        { value: "tailwind", label: "Tailwind CSS" },

        // Mobile Development
        { value: "flutter", label: "Flutter" },
        { value: "react-native", label: "React Native" },
        { value: "swift-ui", label: "SwiftUI" },
        { value: "android", label: "Android" },
        { value: "ios", label: "iOS" },

        // Data Science & AI
        { value: "data-science", label: "Data Science" },
        { value: "machine-learning", label: "Machine Learning" },
        { value: "deep-learning", label: "Deep Learning" },
        { value: "nlp", label: "Natural Language Processing" },
        { value: "data-analysis", label: "Data Analysis" },
        { value: "data-visualization", label: "Data Visualization" },
        { value: "tensorflow", label: "TensorFlow" },
        { value: "pandas", label: "Pandas" },
        { value: "numpy", label: "NumPy" },
        { value: "keras", label: "Keras" },

        // Cybersecurity
        { value: "cybersecurity", label: "Cybersecurity" },
        { value: "ethical-hacking", label: "Ethical Hacking" },
        { value: "penetration-testing", label: "Penetration Testing" },
        { value: "network-security", label: "Network Security" },
        { value: "encryption", label: "Encryption" },

        // DevOps & Cloud
        { value: "devops", label: "DevOps" },
        { value: "ci-cd", label: "CI/CD" },
        { value: "docker", label: "Docker" },
        { value: "kubernetes", label: "Kubernetes" },
        { value: "aws", label: "AWS" },
        { value: "azure", label: "Azure" },
        { value: "google-cloud", label: "Google Cloud" },
        { value: "cloud-computing", label: "Cloud Computing" },
        { value: "serverless", label: "Serverless" },

        // UI/UX
        { value: "ui-design", label: "UI Design" },
        { value: "ux-design", label: "UX Design" },
        { value: "prototyping", label: "Prototyping" },
        { value: "figma", label: "Figma" },
        { value: "adobe-xd", label: "Adobe XD" },
        { value: "design-systems", label: "Design Systems" },
        { value: "user-research", label: "User Research" },

        // Hardware & IoT
        { value: "hardware", label: "Hardware" },
        { value: "arduino", label: "Arduino" },
        { value: "raspberry-pi", label: "Raspberry Pi" },
        { value: "iot", label: "IoT" },
        { value: "robotics", label: "Robotics" },

        // General Tech
        { value: "technology", label: "Technology" },
        { value: "innovation", label: "Innovation" },
        { value: "project-management", label: "Project Management" },
        { value: "open-source", label: "Open Source" },
        { value: "agile", label: "Agile" },
        { value: "scrum", label: "Scrum" },

        // Soft Skills & Career
        { value: "career-advice", label: "Career Advice" },
        { value: "soft-skills", label: "Soft Skills" },
        { value: "networking", label: "Networking" },
        { value: "personal-development", label: "Personal Development" },
        { value: "time-management", label: "Time Management" },

        // Events & Club Activities
        { value: "events", label: "Events" },
        { value: "workshops", label: "Workshops" },
        { value: "hackathons", label: "Hackathons" },
        { value: "club-meetings", label: "Club Meetings" },
        { value: "student-projects", label: "Student Projects" },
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
        reset,
    } = useForm();

    useEffect(() => {
        if (uploaded) {
            setIsSubmitted(false);
            reset();
            setContent("");
            setCoverPhoto("");
            setSelectedCategory(null);
            setSelectedTags([]);
        }
    }, [reset, uploaded]);

    // Handle form submission
    const onSubmit = (data) => {
        setUploading(true);

        if (!coverPhoto || !content || !selectedTags.length) {
            console.warn("required");
            setUploading(false);
            return;
        }
        let tags = selectedTags.map((tag) => tag.value.split(" ").join("-"));

        const formData = new FormData();
        formData.append("file", coverPhoto);
        formData.append(
            !selectedCategory || "upload_preset",
            import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
        );
        formData.append(
            "cloud_name",
            import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
        );
        axios
            .post(
                `https://api.cloudinary.com/v1_1/${
                    import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
                }/image/upload`,
                formData
            )
            .then((res) => {
                if (res.data.url) {
                    const blogData = {
                        title: data.title,
                        content: content,
                        coverPhoto: res.data.url,
                        category: selectedCategory.value.split(" ").join("-"),
                        tags: tags,
                        slug: slugify(data.title, {
                            lower: true,
                            strict: true,
                        }),
                    };
                    handlePostBlog(blogData); // Post blog data to parent component
                }
            });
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
                                            className="rounded-md mt-5"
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
                                {/* Create date */}
                                <label className="form-control w-full">
                                    <div className="label">
                                        <span className="">Create Date</span>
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
                                <CreatableSelect
                                    value={selectedCategory}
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
                                <CreatableSelect
                                    value={selectedTags}
                                    onChange={setSelectedTags}
                                    options={tags}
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
                    {uploading ? (
                        <div className="flex justify-center items-center gap-2">
                            {" "}
                            <span className="loading loading-spinner text-white w-4"></span>
                            Uploading
                        </div>
                    ) : (
                        "Post"
                    )}
                </button>
            </form>
        </div>
    );
};

export default CreateAndUpdateBlogForm;

CreateAndUpdateBlogForm.propTypes = {
    handlePostBlog: PropTypes.func,
    uploading: PropTypes.bool,
    setUploading: PropTypes.func,
    uploaded: PropTypes.bool,
};
