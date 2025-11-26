import { useState } from "react";
import NavBar from "../components/NavBar";
import { Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();  
    
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
        const res = await axios.post("http://localhost:5000/auth/login",data);
        if(!res){
            return Swal.fire({title:"Failed",text:err.response?.data?.message || "No Response!!" ,icon:"error",timer:2000});
        }    
        localStorage.setItem("token",res.data.token);
        Swal.fire({title:"Success",text:"Member Loggin in Successfully",icon:"success",timer:2000,showConfirmButton:true});
        if(res.data.member.role === 'admin'){
          Swal.fire({title:"Success",text:"Admin Logged In Successfully",icon:"success",timer:2000});
          navigate("/admin/dashboard");
        }else{
          navigate('/');
        }
    }
    catch(err){
        Swal.fire({title:"Failed",text:err.response?.data?.message,icon:"error", timer:2000});
    }
  };
  return (
    <div>
      <NavBar />
      <div className="flex justify-center pt-6">
        <div className="w-[90%] max-w-lg bg-white p-10 rounded-xl shadow-xl border border-gray-200">
          <h2 className="text-3xl font-semibold mb-6 text-center">Welcome Back</h2>
          <form onSubmit={handleSubmit} className="space-y-7">
            <input type="email" name="email" placeholder="Email" value={data.email} onChange={handleChange}
              className="w-full p-3 bg-gray-200 placeholder:text-blue-500 rounded outline-none" />
            <input type="password" name="password" placeholder="Password" value={data.password} onChange={handleChange}
              className="w-full p-3 bg-gray-200 placeholder:text-blue-500 rounded outline-none" />
            <button type="submit" className="w-full bg-blue-600 text-white font-semibold p-3 rounded 
              hover:bg-blue-700 hover:text-white transition-all duration-1000 border-2">Login</button>
            <p className="text-center text-sm mt-2">
              Don’t have an account?
              <Link to="/home" className="text-blue-600 underline ml-1 hover:text-blue-800">Register here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
