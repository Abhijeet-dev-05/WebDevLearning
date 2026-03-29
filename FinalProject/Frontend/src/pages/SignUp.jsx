import { useContext, useRef, useState } from "react";
import dp from "../assets/dp.webp";
import { dataContext } from "../context/UserContext";
import axios from 'axios'
import { useNavigate } from "react-router-dom";



const Signup = () => {

  const { serverUrl,userData,setUserData,getUserdata } = useContext(dataContext)
  let navigate=useNavigate()

  let [firstName, setFirstName] = useState('')
  let [lastName, setLastName] = useState('')
  let [userName, setUserName] = useState('')
  let [email, setEmail] = useState('')
  let [password, setPassword] = useState('')
  let [frontendImage,setFrontendImage]=useState(dp)
  let [backendImage,setBackendImage]=useState(null)
  let [message,setMessage]=useState('')
  let [error,setError]=useState('')
  let file=useRef(null)


  const handleSignUp = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')
    
    if(!firstName || !lastName || !userName || !email || !password) {
      setError('Please fill all fields')
      return
    }
    
    try {
      let formData=new FormData()
      formData.append("firstName",firstName)
      formData.append("lastName",lastName)
      formData.append("userName",userName)
      formData.append("email",email.trim().toLowerCase())
      formData.append("password",password)
      if(backendImage){
        formData.append("profileImage",backendImage)
      }
      let {data} = await axios.post(serverUrl + "/api/signup", formData, { withCredentials: true,
        headers:{"Content-Type":"multipart/form-data"}
      })
      console.log("Signup successful:", data)
      setUserData(data.user)
      setMessage(data.message || "Signup successful!")
      setError('')
      navigate('/')
    } catch (error) {
      console.log(error.response?.data || error.message);
      setError(error.response?.data?.message || "Signup failed. Please try again.")
      setMessage('')
    }

  }
  
  function handleImage(e){
    let file=e.target.files[0]
    setBackendImage(file)
    let image=URL.createObjectURL(file)
    setFrontendImage(image)
  }

  return (
    <div className="w-full h-[100vh] bg-black flex justify-center items-center">

      <div className="w-[90%] max-w-[500px] h-[600px] bg-[#141f1f] rounded flex flex-col justify-center items-center gap-[20px]">

        <h1 className="text-white text-[20px] font-semibold">
          Sign Up
        </h1>

        {error && <div className="text-red-500 text-[14px]">{error}</div>}
        {message && <div className="text-green-500 text-[14px]">{message}</div>}

        <form className="w-[100%] flex flex-col items-center justify-center gap-[20px]" onSubmit={handleSignUp}>

          {/* Profile Image */}
          <input type="file" hidden ref={file} onChange={handleImage}/>
          <div className="w-[100px] h-[100px] rounded-full bg-white overflow-hidden relative border-2 border-white">

            <img
              src={frontendImage}
              alt=""
              className="w-[100%] h-[100%] object-cover"
            />

            <div className="w-[100%] h-[100%] bg-black top-0 absolute opacity-0 hover:opacity-50 cursor-pointer flex justify-center items-center text-white text-[16px] font-semibold" onClick={()=>{file.current.click()}}>
              +
            </div>

          </div>

          {/* First + Last Name */}
          <div className="w-[80%] h-[50px] flex justify-center items-center gap-[10px]">

            <input
              type="text"
              placeholder="first name"
              className="w-[50%] h-[100%] bg-white outline-none border-none rounded-lg px-[10px] py-[5px]"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />

            <input
              type="text"
              placeholder="last name"
              className="w-[50%] h-[100%] bg-white outline-none border-none rounded-lg px-[10px] py-[5px]"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />

          </div>

          {/* Username */}
          <input
            type="text"
            placeholder="username"
            className="w-[80%] h-[50px] bg-white outline-none border-none rounded-lg px-[10px] py-[5px]"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />

          {/* Email */}
          <input
            type="email"
            placeholder="email"
            className="w-[80%] h-[50px] bg-white outline-none border-none rounded-lg px-[10px] py-[5px]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="password"
            className="w-[80%] h-[50px] bg-white outline-none border-none rounded-lg px-[10px] py-[5px]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Button */}
          <button className="bg-[#07c7e4] text-black px-[10px] py-[5px] rounded-lg">
            Sign Up
          </button>
          <p className="text-white cursor-pointer" onClick={()=>navigate("/login")}>
            Already have an account ?{" "}
            <span className="text-[#00e3e1]">Login</span>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Signup;