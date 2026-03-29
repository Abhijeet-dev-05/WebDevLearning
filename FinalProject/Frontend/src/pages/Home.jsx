import React, { useContext, useEffect } from 'react'
import { dataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Home() {
    const { userData, setUserData, serverUrl } = useContext(dataContext)
    const navigate = useNavigate()

    useEffect(() => {
        if (!userData || !userData.firstName) {
            navigate('/login')
        }
    }, [userData, navigate])

    const handleLogout = async () => {
        try {
            await axios.get(serverUrl + "/api/logout", {
                withCredentials: true
            })
            setUserData(null)
            navigate('/login')
        } catch (error) {
            console.log("Logout error:", error)
            navigate('/login')
        }
    }

    if (!userData || !userData.firstName) {
        return null
    }

    return (
        <div className="w-full h-[100vh] bg-gradient-to-br from-black via-gray-900 to-black flex justify-center items-center p-4">
            <div className="flex flex-col items-center gap-8 max-w-md">
                
                {/* Profile Image */}
                <div className="relative">
                    {userData.profileImage ? (
                        <img
                            src={userData.profileImage}
                            alt="Profile"
                            className="w-[200px] h-[200px] rounded-full shadow-2xl border-4 border-cyan-500 object-cover"
                        />
                    ) : (
                        <div className="w-[200px] h-[200px] rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-2xl border-4 border-cyan-500">
                            <span className="text-white text-[60px] font-bold">
                                {userData.firstName?.[0]}{userData.lastName?.[0]}
                            </span>
                        </div>
                    )}
                </div>

                {/* Greeting */}
                <div className="text-center">
                    <h1 className="text-white text-[32px] font-bold mb-2">
                        Welcome! 👋
                    </h1>
                    <p className="text-cyan-400 text-[28px] font-semibold">
                        {userData.firstName} {userData.lastName}
                    </p>
                </div>

                {/* Message */}
                <div className="text-center">
                    <p className="text-gray-300 text-[16px]">
                        We're so glad to see you again. Have a wonderful day! ✨
                    </p>
                </div>

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200 w-full"
                >
                    Logout
                </button>

                {/* Footer Info */}
                <div className="text-gray-500 text-[12px] text-center mt-4">
                    <p>@{userData.userName}</p>
                    <p>{userData.email}</p>
                </div>

            </div>
        </div>
    )
}

export default Home
