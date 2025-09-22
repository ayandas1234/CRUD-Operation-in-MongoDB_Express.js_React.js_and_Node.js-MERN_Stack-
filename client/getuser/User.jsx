import React, { useEffect, useState } from 'react'
import axios from "axios";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import "./User.css";

const User = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get("http://localhost:8000/api/users");
                // console.log(response); // in response there is 4 variables config, data, headers, request . under request there is status and statustext.. so our data is fetch under data that's why we write response.data
                
                setUsers(response.data);
            } catch (error) {
                console.log("Error while fetching data", error);
            }
        };
        fetchData();
    }, []);

    const deleteUser = async (userId) => {
        await axios
            .delete(`http://localhost:8000/api/delete/users/${userId}`)
            .then((response) => {
                setUsers((prevUser) => prevUser.filter((user) => user._id !== userId));
                toast.success(response.data.message, { position: "top-right" });
            })
            .catch((error) => {
                console.log(error);
            });
    };
    return (
        <div className="p-6">
            <Link
                to="/add"
                type="button"
                className="inline-flex items-center gap-2 px-4 py-2 mb-4 text-white bg-blue-600 rounded-lg shadow hover:bg-blue-700 transition"
            >
                Add User <i className="fa-solid fa-user-plus"></i>
            </Link>

            <div className="overflow-x-auto">
                <table className="w-full border border-gray-200 text-left text-sm">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-4 py-2 border">S.No.</th>
                            <th className="px-4 py-2 border">Name</th>
                            <th className="px-4 py-2 border">Email</th>
                            <th className="px-4 py-2 border">Address</th>
                            <th className="px-4 py-2 border">Phone</th>
                            <th className="px-4 py-2 border">Date</th>
                            <th className="px-4 py-2 border">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, index) => (
                            <tr
                                key={user._id}
                                className="hover:bg-gray-50 transition"
                            >
                                <td className="px-4 py-2 border">{index + 1}</td>
                                <td className="px-4 py-2 border">{user.name}</td>
                                <td className="px-4 py-2 border">{user.email}</td>
                                <td className="px-4 py-2 border">{user.address}</td>
                                <td className="px-4 py-2 border">{user.phone}</td>
                                <td className="px-4 py-2 border">{user.date}</td>
                                <td className="px-4 py-2 border space-x-2">
                                    <Link
                                        to={`/update/${user._id}`}
                                        className="inline-flex items-center px-3 py-1 text-white bg-blue-500 rounded hover:bg-blue-600 transition"
                                    >
                                        <i className="fa-solid fa-pen-to-square"></i>
                                    </Link>
                                    <button
                                        onClick={() => deleteUser(user._id)}
                                        className="inline-flex items-center px-3 py-1 text-white bg-red-500 rounded hover:bg-red-600 transition"
                                    >
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default User
