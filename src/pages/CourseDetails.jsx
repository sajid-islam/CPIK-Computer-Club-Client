import { useParams } from "react-router-dom";

const CourseDetails = () => {
    const {id} = useParams()
    console.log(id);
    return (
        <div>
            Hello
        </div>
    );
};

export default CourseDetails;