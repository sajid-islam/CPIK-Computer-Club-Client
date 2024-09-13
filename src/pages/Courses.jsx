import ParticleImage, { forces } from "react-particle-image";
import coursesImg from "../assets/images/cropped-Logo-Long-Text.png"
import useWindowSize from "@rooks/use-window-size";

const Courses = () => {
    const particleOptions = {
        filter: ({ x, y, image }) => {
            // Get pixel
            const pixel = image.get(x, y);
            // Make a particle for this pixel if blue > 50 (range 0-255)
            return pixel.b > 50;
        },
        color: () => "#000",
    };
    const motionForce = (x, y) => {
        return forces.disturbance(x, y, 5)
    }
    const { innerWidth, innerHeight } = useWindowSize();

    const imageWidth = Math.min(innerWidth * 0.9, 640); 
    const imageHeight = (innerHeight / 640) * 155;
    return (
        <>
            <header className="flex justify-center">

                    <ParticleImage
                        src={coursesImg}
                        scale={.55}
                        entropy={20}
                        maxParticles={5000}
                        particleOptions={particleOptions}
                        backgroundColor="#ffff"
                        mouseMoveForce={motionForce}
                        touchMoveForce={motionForce}
                        width={imageWidth}
                        height={imageHeight}
                    />


            </header>
        </>
    );
};

export default Courses;