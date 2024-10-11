import { useRef, useState } from "react";
import ReactWebcam from "react-webcam";

const Webcam = () => {
    const webcamRef = useRef(null);
    const [imgSrc, setImgSrc] = useState(null);
    console.log(imgSrc);

    const handleCapture = () => {
        const imageSrc = webcamRef.current.getScreenshot();
        setImgSrc(imageSrc);
    };

    const handleDownload = () => {
        const link = document.createElement("a");
        link.download = "image.png";
        link.href = imgSrc;
        link.click();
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
                        width: 1280,
                        height: 720,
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
                            className="h-full rounded-lg"
                        />
                        <div className="mt-2 flex gap-2">
                            <button
                                onClick={() => setImgSrc(null)}
                                className="btn primary-btn "
                            >
                                Remove
                            </button>
                            <button
                                onClick={handleDownload}
                                className="btn primary-btn "
                            >
                                Download
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Webcam;
