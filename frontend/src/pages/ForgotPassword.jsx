import React, { useState } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { serverUrl } from "../App";
import axios from "axios";
import { ClipLoader } from "react-spinners";

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [newPassword,setNewPassword]=useState("");
  const [confirmPassword,setConfirmPassword]=useState("");
  const [err,setErr]=useState("");
  const [loading, setLoading]=useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);

  const handleSendOtp=async ()=>{
    setLoading(true);
    try{
      const result =await axios.post(`${serverUrl}/api/auth/send-otp`,{email},{withCredentials:true});
      setStep(2);
      console.log(result);
      setErr("");
      setLoading(false);
    }
    catch(err){
      setErr(err?.response?.data?.message);
      setLoading(false);
    }
  }
   const handleVerifyOtp=async ()=>{
    setLoading(true);
    try{
      const result =await axios.post(`${serverUrl}/api/auth/verify-otp`,{email,otp},{withCredentials:true});
      setStep(3);
      setErr("");
      console.log(result);
      setLoading(false);
    }
    catch(err){
       setErr(err?.response?.data?.message);
       setLoading(false);
    }
  }

  const handleResetPasswordOtp=async ()=>{

    if(newPassword!=confirmPassword){
      // alert("passwords do not mactch!");
      return setErr("Password does not match!");
    }
    setLoading(true);
    try{
      const result =await axios.post(`${serverUrl}/api/auth/reset-password`,{email,newPassword},{withCredentials:true});
      setErr("");
      navigate("/signin");
      console.log(result);
      setLoading(false);
    }
    catch(err){
      // console.log(err);
       setErr(err?.response?.data?.message);
       setLoading(false);
    }
  }

  return (
    <div className="flex w-full items-center justify-center min-h-screen p-4 bg-[#fff9f6]">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-8">
        <div className="flex gap-4 items-center mb-4">
          <FaArrowLeftLong
            size={30}
            className="text-[#ff4d2d] cursor-pointer"
            onClick={() => navigate("/signin")}
          />
          <h1 className="text-2xl font-bold text-center text-[#ff4d2d]">
            Forgot Password
          </h1>
        </div>

        {step == 1 && (
          <div>
            <div className="mb-6 ">
              <label
                htmlFor="email"
                className="block text-gray-700 font-medium mb-1"
              >
                Email
              </label>
              <input
                type="email"
                className="w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none "
                placeholder="abc@gmail.com"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                required
              />
            </div>
            <button
              className={`w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer`}
              onClick={handleSendOtp}
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} color="white"/>:"Send OTP"}
            </button>

            {err && <p className="text-red-500 text-center my-[10px]">*{err}</p>}

          </div>
        )}

        {step == 2 && (
          <div>
            <div className="mb-6 ">
              <label
                htmlFor="email"
                className="block text-gray-700 font-medium mb-1"
              >
                Enter OTP
              </label>
              <input
                type="text"
                className="w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none "
                placeholder="******"
                onChange={(e) => setOtp(e.target.value)}
                value={otp}
                required
                
              />
            </div>
            <button
              className={`w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer`}
              onClick={handleVerifyOtp}
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} color="white"/>:"Verify"}
            </button>

          {err && <p className="text-red-500 text-center my-[10px]">*{err}</p>}

          </div>
        )}

        {step == 3 && (
          <div>
            <div className="mb-6 ">
              <label
                htmlFor="newPassword"
                className="block text-gray-700 font-medium mb-1"
              >
                New Password
              </label>
              <div className="relative">
                <input
                  type={`${showPassword ? "text" : "password"}`}
                  className="w-full border-1px border-gray-200 rounded-lg px-3 py-2 focus:outline-none "
                  placeholder="Enter New Password"
                  onChange={(e) => setNewPassword(e.target.value)}
                  value={newPassword}
                  required
                />
                <button
                  className="absolute right-3 top-[13px] text-gray-500 cursor-pointer"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {!showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
                </button>
              </div>
            </div>

<div className="mb-6 ">
              <label
                htmlFor="newPassword"
                className="block text-gray-700 font-medium mb-1"
              >
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={`${showPassword2 ? "text" : "password"}`}
                  className="w-full border-1px border-gray-200 rounded-lg px-3 py-2 focus:outline-none "
                  placeholder="Enter Password"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  value={confirmPassword}
                  required
                />
                <button
                  className="absolute right-3 top-[13px] text-gray-500 cursor-pointer"
                  onClick={() => setShowPassword2((prev) => !prev)}
                >
                  {!showPassword2 ? <FaRegEye /> : <FaRegEyeSlash />}
                </button>
              </div>
            </div>

            
            <button
              className={`w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer`}
              onClick={handleResetPasswordOtp}
              disabled={loading}
            >
             {loading ? <ClipLoader size={20} color="white"/>:"Reset Password"}
            </button>

            {err && <p className="text-red-500 text-center my-[10px]">*{err}</p>}

          </div>
        )}
      </div>
    </div>
  );
}
