import React, { createContext, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
export const dataContext=createContext()

const serverUrl='http://localhost:1000'

function UserContext({children}) {
    let navigate=useNavigate()
    let[userData,setUserData]=useState(null)

    const getUserdata=async()=>{
        try {
            let {data}=await axios.get(serverUrl + "/api/getuserdata",{
                withCredentials:true
            })
            setUserData(data)

        } catch (error) {
            navigate("/login")
            console.log(error)
        }
    }

    const value={
        serverUrl,userData,setUserData,getUserdata
    }

  return (
    <dataContext.Provider value={value}>
      {children}
    </dataContext.Provider>
  )
}

export default UserContext
