import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const Update = () => {
    const [user, setUser] = useState({ name: "", email: "", address: "" });
    const navigate = useNavigate();
    const { id } = useParams();

    const inputHandler = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };

    useEffect(() => {
        axios
            .get(`http://localhost:8000/api/users/${id}`)
            .then((response) => {
                setUser(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, [id]);

    const submitForm = async (e) => {
        e.preventDefault();
        await axios
            .put(`http://localhost:8000/api/update/users/${id}`, user)
            .then((response) => {
                toast.success(response.data.message, { position: "top-right" });
                navigate("/");
            })
            .catch((error) => {
                console.log(error);
            });
    };
    return (
        <div className="bg-white w-full max-w-md mx-auto mt-12 p-8 rounded-lg shadow-lg">
            <Link
                to="/"
                className="inline-flex items-center gap-2 px-4 py-2 text-white bg-gray-500 rounded hover:bg-gray-600 transition"
            >
                <i className="fa-solid fa-backward"></i> Back
            </Link>

            <h3 className="mt-6 text-center text-xl font-bold text-cyan-700 uppercase tracking-wide drop-shadow-md">
                Update User
            </h3>

            <form className="mt-6 space-y-4" onSubmit={submitForm}>
                <div className="flex flex-col">
                    <label htmlFor="name" className="mb-1 font-medium">
                        Name:
                    </label>
                    <input
                        type="text"
                        id="name"
                        value={user.name}
                        onChange={inputHandler}
                        name="name"
                        autoComplete="off"
                        placeholder="Enter your Name"
                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-cyan-500"
                    />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="email" className="mb-1 font-medium">
                        E-mail:
                    </label>
                    <input
                        type="email"
                        id="email"
                        value={user.email}
                        onChange={inputHandler}
                        name="email"
                        autoComplete="off"
                        placeholder="Enter your Email"
                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-cyan-500"
                    />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="address" className="mb-1 font-medium">
                        Address:
                    </label>
                    <input
                        type="text"
                        id="address"
                        value={user.address}
                        onChange={inputHandler}
                        name="address"
                        autoComplete="off"
                        placeholder="Enter your Address"
                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-cyan-500"
                    />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="phone" className="mb-1 font-medium">
                        Phone:
                    </label>
                    <input
                        type="text"
                        id="phone"
                        value={user.phone}
                        onChange={inputHandler}
                        name="phone"
                        autoComplete="off"
                        placeholder="Enter your Phone Number"
                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-cyan-500"
                    />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="Date" className="mb-1 font-medium">
                        Date:
                    </label>
                    <input
                        type="date"
                        id="date"
                        value={user.date}
                        onChange={inputHandler}
                        name="date"
                        autoComplete="off"
                        placeholder=""
                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-cyan-500"
                    />
                </div>

                <div>
                    <button
                        type="submit"
                        className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                    >
                        Submit
                    </button>
                </div>
            </form>
        </div>
    )
}

export default Update
