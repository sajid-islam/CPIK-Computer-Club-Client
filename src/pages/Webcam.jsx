import axios from "axios";
import { useContext, useRef, useState } from "react";
import ReactWebcam from "react-webcam";
import { updateProfile } from "firebase/auth";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { AuthContext } from "../context/AuthProvider";
import { useNavigate } from "react-router-dom";
import { DataContext } from "../context/DataProvider";

const Webcam = () => {
    const webcamRef = useRef(null);
    const { user } = useContext(AuthContext);
    const axiosPrivate = useAxiosPrivate();
    const [imgSrc, setImgSrc] = useState(null);
    const [uploading, setUploading] = useState(false);
    const {setUserProfileImage} = useContext(DataContext)
    const image = "data:image/png;base64," + imgSrc;
    const navigate = useNavigate();

    const handleCapture = () => {
        const imageSrc = webcamRef.current.getScreenshot();
        setImgSrc(imageSrc);
    };

    const handleUpdateImage = () => {
        const formData = new FormData();
        formData.append("file", image);
        formData.append("upload_preset", "cpik_cm_clup");
        formData.append("cloud_name", "dmw6sy4dx");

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
                setUploading(true);
                axios
                    .post(
                        "https://api.cloudinary.com/v1_1/dmw6sy4dx/image/upload",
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
                                        setUploading(false);
                                        navigate("/profile");
                                        toast.success(
                                            "Image Updated Successfully"
                                        );
                                    }
                                });
                                setUserProfileImage(res.data.url)
                        }
                    })
                    .catch((err) => {
                        toast.error(err.message);
                        setUploading(false);
                    });
            }
        });
    };

    return (
        <div className="flex flex-col md:flex-row gap-10 justify-center items-center mt-10 px-5 md:px-10 lg:px-28">
            <div className="">
                <ReactWebcam
                    audio={false}
                    mirrored={true}
                    ref={webcamRef}
                    screenshotFormat="image/png"
                    videoConstraints={{
                        width: 500,
                        height: 500,
                        facingMode: "user",
                    }}
                />
                <button
                    onClick={handleCapture}
                    className="btn primary-btn mt-2"
                >
                    Capture Image
                </button>
            </div>
            <div className="w-full">
                {imgSrc && (
                    <div>
                        <img
                            src={imgSrc}
                            alt="webcam"
                            className="h-full w-full md:w-auto rounded-lg"
                        />
                        <div className="mt-2 flex gap-2">
                            <button
                                onClick={() => setImgSrc(null)}
                                className="btn primary-btn "
                            >
                                Remove
                            </button>
                            <button
                                onClick={handleUpdateImage}
                                className="btn primary-btn "
                            >
                                {uploading ? "Uploading..." : "Upload"}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Webcam;
