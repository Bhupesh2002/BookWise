import { useState } from "react";
import NavBar from "../components/NavBar";
import { Link } from "react-router-dom";
import axios from 'axios'
import Swal from 'sweetalert2';
import { useNavigate } from "react-router-dom";

const Register = () => {

  const navigate = useNavigate();

  const [data, setData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
        const res = await axios.post("http://localhost:5000/auth/register",data);
        if(!res.data){
            return Swal.fire({title:"Failed",text:err.response?.data?.message ,icon:"error",timer:2000});
        }
        Swal.fire({
            title:"Success",
            text:res.data.message || "Register Successful!",
            icon:"success",
            timer:2000
        });
        navigate('/login');
    }
    catch(err){
        Swal.fire({ title:"Failed", text:err.response?.data?.message,icon:"error", showConfirmButton:true,timer:2000 });
    }
  };
  return (
    <div>
        <NavBar/>
            <div className="flex justify-center pt-6">
                <div className="w-[90%] max-w-lg bg-white p-10 rounded-xl shadow-xl border border-gray-200">
                    <h2 className="text-3xl font-semibold mb-6 text-center">Join BookWise</h2>
                    <form onSubmit={handleSubmit} className="space-y-7">
                    <input type="text" name="fullName" placeholder="Full Name" value={data.fullName} onChange={handleChange}
                        className="w-full p-3 bg-gray-200 placeholder:text-blue-500 rounded outline-none"/>
                    <input type="email" name="email" placeholder="Email" value={data.email} onChange={handleChange}
                        className="w-full p-3 bg-gray-200 placeholder:text-blue-500 rounded outline-none"/>
                    <input type="password" name="password" placeholder="Password" value={data.password} onChange={handleChange}
                        className="w-full p-3 bg-gray-200 placeholder:text-blue-500 rounded outline-none"/>
                    <input type="password" name="confirmPassword" placeholder="Confirm Password" value={data.confirmPassword} onChange={handleChange}
                        className="w-full p-3 bg-gray-200 placeholder:text-blue-500 rounded outline-none"/>
                    <button type="submit" className="w-full bg-blue-600 text-white font-semibold p-3 rounded 
                        hover:bg-blue-700 hover:text-white transition-all duration-1000 border-2"> Register
                    </button>
                    <p className="text-center text-sm mt-2">Already have an account?
                        <Link to="/login" className="text-blue-600 underline ml-1 hover:text-blue-800">
                            Sign In
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    </div>
  );
};

export default Register;
