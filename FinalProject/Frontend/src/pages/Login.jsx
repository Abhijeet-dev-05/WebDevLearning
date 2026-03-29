import { useContext, useState } from "react";
import { dataContext } from "../context/UserContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const { serverUrl, userData,setUserData,getUserdata } = useContext(dataContext);
  let navigate=useNavigate()

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const {data} = await axios.post(
        serverUrl + "/api/login",
        {
          email: email.trim().toLowerCase(),
          password,
        },
        { withCredentials: true }
      );
      console.log("Login successful:", data)
      setUserData(data.user)
      navigate("/")

    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || error.message)
    }
  };

  return (
    <div className="w-full h-[100vh] bg-black flex justify-center items-center">
      
      <div className="w-[90%] max-w-[500px] h-[400px] bg-[#141f1f] rounded flex flex-col justify-center items-center gap-[20px]">
        
        <h1 className="text-white text-[20px] font-semibold">
          Login
        </h1>

        <form
          className="w-[100%] flex flex-col items-center justify-center gap-[20px]"
          onSubmit={handleLogin}
        >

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
            Login
          </button>

          <p className="text-white cursor-pointer" onClick={()=>navigate("/signup")}>
            Want to Create new Account ?{" "}
            <span className="text-[#00e3e1]">Sign Up</span>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Login;