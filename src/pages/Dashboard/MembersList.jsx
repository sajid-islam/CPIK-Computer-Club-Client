import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    useReactTable,
} from "@tanstack/react-table";
import { useMemo } from "react";
import Loading from "../../components/Loading/Loading";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import { useQuery } from "@tanstack/react-query";
import { FaFacebook } from "react-icons/fa";
import { MdBloodtype } from "react-icons/md";
import "./Dashboard.css";
import { FaUserEdit } from "react-icons/fa";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";

const MembersList = () => {
    const axiosPrivate = useAxiosPrivate();
    const {
        data: membersList = [],
        isPending,
        refetch,
    } = useQuery({
        queryKey: ["membersList"],
        queryFn: async () => {
            const res = await axiosPrivate.get("/users/membersList");
            return res.data;
        },
    });

    const handleUpdateRole = (e) => {
        e.preventDefault();
        const role = e.target.role.value;
        const id = e.target.id.value;
        axiosPrivate.put(`/users/updateRole/${id}`, { role }).then((res) => {
            console.log(res.data);
            if (res.data.modifiedCount > 0) {
                document.getElementById(`my_modal_${id}`).close();
                toast.success("Role updated successfully");
                refetch();
            }
        });
    };

    const handleRemoveMember = (id, name) => {
        Swal.fire({
            title: "Are you sure?",
            text: `Are your sure you want to remove ${name} ?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Remove!",
        }).then((result) => {
            if (result.isConfirmed) {
                axiosPrivate.delete(`/users/removeMember/${id}`).then((res) => {
                    console.log(res.data);
                    if (res.data.modifiedCount > 0) {
                        toast.success("Member removed successfully");
                        refetch();
                    }
                });
            }
        });
    };

    const columnHelper = createColumnHelper();
    const columns = [
        columnHelper.accessor("#", {
            cell: (info) => info.row.index + 1,
            header: "S.NO",
        }),
        columnHelper.accessor("image", {
            cell: (info) => (
                <img
                    src={info.getValue()}
                    className="w-8 h-8 rounded-full"
                    alt="userImage"
                />
            ),
            header: "Image",
        }),
        columnHelper.accessor("name", {
            cell: (info) => info.getValue(),
            header: "Name",
        }),
        columnHelper.accessor("email", {
            cell: (info) => info.getValue(),
            header: "Email",
        }),
        columnHelper.accessor("phone", {
            cell: (info) => "+" + info.getValue(),
            header: "Phone",
        }),
        columnHelper.accessor("boardRoll", {
            cell: (info) => info.getValue(),
            header: "Board Roll",
        }),
        columnHelper.accessor("department", {
            cell: (info) => info.getValue(),
            header: "Department",
        }),
        columnHelper.accessor("semester", {
            cell: (info) => info.getValue(),
            header: "Semester",
        }),
        columnHelper.display({
            cell: ({ row }) => (
                <div>
                    <div
                        onClick={() =>
                            document
                                .getElementById(`my_modal_${row.original._id}`)
                                .showModal()
                        }
                        className="flex justify-center items-center gap-2 primary-btn hover:cursor-pointer py-1 px-2 rounded"
                    >
                        <span className="">
                            {row.original.role.charAt(0).toUpperCase() +
                                row.original.role.slice(1)}
                        </span>
                        <FaUserEdit size={20} />
                    </div>
                    <dialog
                        id={`my_modal_${row.original._id}`}
                        className="modal"
                    >
                        <div className="modal-box space-y-4">
                            <form method="dialog">
                                {/* if there is a button in form, it will close the modal */}
                                <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                                    ✕
                                </button>
                            </form>
                            <h3 className="font-bold text-lg">
                                Edit {row.original.name + "'s"} Role
                            </h3>
                            <form onSubmit={handleUpdateRole}>
                                <input
                                    name="id"
                                    type="text"
                                    hidden
                                    defaultValue={row.original._id}
                                />
                                <select
                                    className="select select-bordered w-full"
                                    name="role"
                                    id="role"
                                    defaultValue={row.original.role}
                                >
                                    <option value="president">President</option>
                                    <option value="member">Member</option>
                                    <option value="mentor">Mentor</option>
                                    <option value="cashier">Cashier</option>
                                </select>
                                <button
                                    type="submit"
                                    className="btn mt-5 secondary-btn w-full"
                                >
                                    Update
                                </button>
                            </form>
                        </div>
                    </dialog>
                </div>
            ),
            header: "Role",
        }),
        columnHelper.accessor("birthday", {
            cell: (info) => new Date(info.getValue()).toDateString(),
            header: "Birthday",
        }),
        columnHelper.accessor("bloodGroup", {
            cell: (info) => (
                <div className="text-red-500 flex justify-center items-center gap-1">
                    <MdBloodtype size={20} />
                    <span className="font-semibold">{info.getValue()}</span>
                </div>
            ),
            header: "Blood Group",
        }),
        columnHelper.display({
            cell: ({ row }) => (
                <div className="flex gap-2 items-center justify-center">
                    {row.original.socialLinks.map((link) => (
                        <a
                            key={link._id}
                            href={link.facebook}
                            className="text-blue-500"
                            target="_blank"
                        >
                            <FaFacebook size={20} />
                        </a>
                    ))}
                </div>
            ),
            header: "Social Links",
        }),
        columnHelper.accessor("currentAddress", {
            cell: (info) => info.getValue(),
            header: "C_Address",
        }),
        columnHelper.accessor("permanentAddress", {
            cell: (info) => info.getValue(),
            header: "P_Address",
        }),
        columnHelper.display({
            cell: ({ row }) => (
                <div>
                    <button
                        onClick={() => handleRemoveMember(row.original._id, row.original.name)}
                        className="btn btn-xs btn-error text-white"
                    >
                        Remove
                    </button>
                </div>
            ),
            header: "Action",
        }),
    ];

    const data = useMemo(() => membersList || [], [membersList]);

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    if (isPending) {
        return <Loading />;
    }

    return (
        <div className="z-10 w-full">
            {membersList.length > 0 ? (
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            {table.getHeaderGroups().map((headerGroup, idx) => (
                                <tr key={idx}>
                                    {headerGroup.headers.map((header, idx) => (
                                        <th
                                            key={idx}
                                            className="px-4 py-2 text-left"
                                        >
                                            {flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                        </th>
                                    ))}
                                </tr>
                            ))}
                        </thead>
                        <tbody>
                            {table.getRowModel().rows.map((row, idx) => (
                                <tr key={idx}>
                                    {row.getVisibleCells().map((cell, idx) => (
                                        <td key={idx} className="px-4 py-2">
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <h1 className="text-3xl mt-20 font-bold text-center">
                    No Members Found
                </h1>
            )}
        </div>
    );
};

export default MembersList;
