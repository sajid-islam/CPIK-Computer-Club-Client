import AboutClub from "../components/AboutClub/AboutClub";
import Banner from "../components/Banner/Banner";

const Home = () => {
    return (
        <div className="px-5 md:px-10 lg:px-28 ">
            <header>
                <Banner />
            </header>
            <AboutClub/>
        </div>
    );
};

export default Home;