import React from "react";
import {useNavigate } from "react-router-dom";

function LoginSingup() {
  let navigate=useNavigate()
  return (
    <div className="h-full w-full relative bg-transparent">
      <div className=" w-full absolute bottom-10 flex flex-col px-6">
        <h2 className="text-2xl font-bold">Welcome to PopX</h2>
        <p className="text-base text-gray-600">
          Lorem ipsum dolor sit amet, <br /> consectetur adipisicing elit,
        </p>

        <button onClick={()=>navigate("/signup")} className="bg-[#6c25ff] w-full border-none rounded-sm py-2 text-white mt-2 hover:bg-[#7c25ff]">Create Account</button>
        <button onClick={()=>navigate("/login")} className="bg-[#c4aef1] w-full border-none rounded-sm py-2 text-black mt-3 hover:bg-[#d5aef1]">Already Registered? Login</button>
      </div>
    </div>
  );
}

export default LoginSingup;
