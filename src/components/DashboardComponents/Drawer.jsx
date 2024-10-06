import PropTypes from 'prop-types'
import "./DashboardComponents.css"
const Drawer = ({ setShowDashboard, showDashboard }) => {
    return (
        <div className={`drawer lg:drawer-open transition-all duration-300 ease-in-out transform ${!showDashboard ? "lg:translate-x-0" : "lg:-translate-x-full"} lg:fixed lg:w-72 `}>
            <input id="my-drawer-2" type="checkbox" checked={showDashboard} onChange={() => setShowDashboard(!showDashboard)} className="drawer-toggle" />

            <div className="drawer-side scroll-hide">
                <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
                <div className={`menu bg-base-200 text-base-content min-h-full w-72 ${!showDashboard ? "lg:w-72" : "lg:w-0"} p-4`}>
                    {/* Sidebar content here */}
                    <div className='flex gap-5'>
                        <img src="https://i.ibb.co.com/7Gxtn93/club-profile.png" className="rounded-lg w-16 h-16" alt="" />
                        <div>
                            <h1 className='text-2xl font-bold tracking-[0.5em]'>CPIK</h1>
                            <h2 className='text-xl uppercase font-semibold'>Computer Club</h2>
                        </div>
                    </div>
                    <ul className='mt-5'>
                        <li><a>Sidebar Item 1</a></li>
                        <li><a>Sidebar Item 2</a></li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Drawer;
Drawer.propTypes = {
    showDashboard: PropTypes.bool,
    setShowDashboard: PropTypes.func
}