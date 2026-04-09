import axios from "axios"
import { useEffect, useState } from 'react'

const Axios = () => {

    const [users, setUsers] = useState([]);
    const [userDetails, setUserDetails] = useState({
        name: '',
        age: ''
    })

    const fetchData = async () => {
        const response = await axios({
            url: 'https://69b57418be587338e715e786.mockapi.io/api/v1/users'
        });
        setUsers(response.data)
    }

    const postData = async () => {
        if (userDetails.name === "" || userDetails.age === "") {
            alert("Fill in the details below..")
            return;
        }
        await axios({
            url: 'https://69b57418be587338e715e786.mockapi.io/api/v1/users',
            method: 'post',
            data: userDetails
        });
        setUserDetails({
            name: '',
            age: ''
        })

        fetchData()

    }

    const handleInput = (e) => {
        const { name, value } = e.target;

        setUserDetails(prevDetails => {
            return {
                ...prevDetails,
                [name]: value,
            }
        })
    }


    const editData = async (userDetails) => {
        await axios({
            url: `https://69b57418be587338e715e786.mockapi.io/api/v1/users/${userDetails.id}`,
            method: 'put',
            data: userDetails
        });
        setUserDetails({
            name: '',
            age: ''
        })
        fetchData()
    }

    const deleteData = async (userDetails) => {
        await axios({
            url: `https://69b57418be587338e715e786.mockapi.io/api/v1/users/${userDetails.id}`,
            method: 'delete',
        });

        fetchData()
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (

        <div className="min-h-screen bg-black text-white flex flex-col items-center px-4 py-10">

            <div className="w-full max-w-md bg-gray-900 border border-white/20 rounded-2xl p-6 shadow-lg">
                <h1 className="text-2xl font-semibold text-center mb-6">User Management</h1>

                <div className="flex flex-col gap-4">
                    <input
                        className="border border-white/30 bg-black rounded-lg px-4 py-3 outline-none focus:border-white transition"
                        type="text"
                        placeholder="Enter name"
                        name="name"
                        value={userDetails.name}
                        onChange={handleInput}
                    />

                    <input
                        className="border border-white/30 bg-black rounded-lg px-4 py-3 outline-none focus:border-white transition"
                        type="number"
                        placeholder="Enter age"
                        name="age"
                        value={userDetails.age}
                        onChange={handleInput}
                    />

                    {userDetails.editMode ? (
                        <button
                            className="border border-white rounded-lg px-4 py-3 font-medium hover:bg-white hover:text-black transition"
                            onClick={() => editData(userDetails)}
                        >
                            Save Data
                        </button>
                    ) : (
                        <button
                            className="border border-white rounded-lg px-4 py-3 font-medium hover:bg-white hover:text-black transition"
                            onClick={postData}
                        >
                            Post Data
                        </button>
                    )}
                </div>
            </div>

            <div className="w-full max-w-4xl mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {users.map((userDetails) => {
                    return (
                        <div
                            key={userDetails.id}
                            className="bg-gray-900 border border-white/20 rounded-2xl p-5 shadow-md hover:scale-[1.02] transition"
                        >
                            <div className="space-y-2 mb-5">
                                <p className="text-lg font-medium">
                                    <span className="text-white/70">Name:</span> {userDetails.name}
                                </p>
                                <p className="text-lg font-medium">
                                    <span className="text-white/70">Age:</span> {userDetails.age}
                                </p>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    className="flex-1 border border-white rounded-lg px-3 py-2 hover:bg-white hover:text-black transition"
                                    onClick={() => setUserDetails({ ...userDetails, editMode: true })}
                                >
                                    Edit
                                </button>

                                <button
                                    className="flex-1 border border-white rounded-lg px-3 py-2 hover:bg-white hover:text-black transition"
                                    onClick={() => deleteData(userDetails)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Axios