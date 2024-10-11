const Banner = () => {
    return (
        <>
            <section className="mt-10 flex flex-col md:flex-row justify-center items-center gap-10">
                <div className="order-2 md:order-1 md:w-1/2">
                    <h2 className="responsive-title font-semibold">
                        Empowering Tech Minds
                    </h2>
                    <p className="text-lg mt-4">
                        Our mission is to foster{" "}
                        <span className="font-semibold">innovation</span> and{" "}
                        <span className="font-semibold">collaboration</span>{" "}
                        among students passionate about technology and computer
                        science.
                    </p>
                    <button className="btn w-full md:w-auto mt-5 primary-btn">
                        Contact Us
                    </button>
                </div>
                <div className="flex-1 order-1 md:order-2">
                    <img
                        className="rounded-2xl"
                        src="https://i.ibb.co.com/0BDQyYt/Blue-Modern-Business-Facebook-Cover-1.png"
                        alt="banner.png"
                    />
                </div>
            </section>
        </>
    );
};

export default Banner;
