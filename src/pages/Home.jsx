import AboutClub from "../components/AboutClub/AboutClub";
import Banner from "../components/Banner/Banner";
import CoursesSection from "../components/CoursesSection/CoursesSection";

const Home = () => {
    return (
        <div className="px-5 md:px-10 lg:px-28 ">
            <header>
                <Banner />
            </header>
            <AboutClub />
            <CoursesSection />
        </div>
    );
};

export default Home;
