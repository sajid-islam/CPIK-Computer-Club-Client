import { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import { toast } from "react-hot-toast";

const AddTourCollectionModal = () => {
    const axiosPrivate = useAxiosPrivate();
    const { user } = useContext(AuthContext);
    const handleAddCollection = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const roll = e.target.roll.value;
        const semester = e.target.semester.value;
        const amount = parseInt(e.target.amount.value);
        const collectedBy = user.email;
        const collectionDetails = {
            name,
            roll,
            semester,
            amount,
            collectedBy,
        };
        axiosPrivate
            .post("/tourscollections/tour2025", collectionDetails)
            .then((res) => {
                if (res.data.message === "fully_paid") {
                    document.getElementById("my_modal_3").close();
                    e.target.reset();
                    return toast.error(
                        "Payment not needed! User is already fully paid."
                    );
                }
                if (res.data.message === "overpaid") {
                    document.getElementById("my_modal_3").close();
                    e.target.reset();
                    return toast.error(
                        `Transaction failed! Overpaid. The total amount cannot exceed 3500. The due amount is ${res.data.due}.`
                    );
                }
                if (res.status === 201) {
                    e.target.reset()
                    document.getElementById("my_modal_3").close();
                    toast.success("Payment successful!")
                }
                console.log(res.data);
            });
    };
    return (
        <div>
            <dialog id="my_modal_3" className="modal">
                <div className="modal-box">
                    <form method="dialog">
                        {/* if there is a button in form, it will close the modal */}
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                            ✕
                        </button>
                    </form>
                    <div>
                        <form onSubmit={handleAddCollection}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <label className="form-control w-full max-w-xs">
                                    <div className="label">
                                        <span className="label-text">Name</span>
                                    </div>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Type Name"
                                        required
                                        className="input input-bordered w-full max-w-xs"
                                    />
                                </label>
                                <label className="form-control w-full max-w-xs">
                                    <div className="label">
                                        <span className="label-text">Roll</span>
                                    </div>
                                    <input
                                        type="number"
                                        name="roll"
                                        placeholder="Type Roll"
                                        required
                                        className="input input-bordered w-full max-w-xs"
                                    />
                                </label>
                                <label className="form-control w-full max-w-xs">
                                    <div className="label">
                                        <span className="label-text">
                                            Semester
                                        </span>
                                    </div>
                                    <select
                                        defaultValue=""
                                        name="semester"
                                        required
                                        className="select select-bordered"
                                    >
                                        <option value="">
                                            select semester
                                        </option>
                                        <option value="1st">1st</option>
                                        <option value="2nd">2nd</option>
                                        <option value="3rd">3rd</option>
                                        <option value="4th">4th</option>
                                        <option value="5th">5th</option>
                                        <option value="6th">6th</option>
                                        <option value="7th">7th</option>
                                        <option value="8th">8th</option>
                                    </select>
                                </label>
                                <label className="form-control w-full max-w-xs">
                                    <div className="label">
                                        <span className="label-text">
                                            Amount
                                        </span>
                                    </div>
                                    <input
                                        type="number"
                                        name="amount"
                                        min={50}
                                        max={3000}
                                        placeholder="Type Amount"
                                        required
                                        className="input input-bordered w-full max-w-xs"
                                    />
                                </label>
                            </div>
                            <button
                                type="submit"
                                className="btn bg-secondary hover:bg-secondary/85 text-white mt-5 w-full"
                            >
                                Add
                            </button>
                        </form>
                    </div>
                </div>
            </dialog>
        </div>
    );
};

export default AddTourCollectionModal;
