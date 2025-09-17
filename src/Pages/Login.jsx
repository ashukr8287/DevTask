import React, { useState } from "react";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", form);
    // 👉 yaha backend API call kar sakte ho
  };

  const isDisabled = !form.email || !form.password;

  return (
    <div className="h-full w-full px-6 pt-10">
      <div>
        {/* Heading */}
        <h2 className="text-2xl font-bold mb-1">Signin to your</h2>
        <h2 className="text-2xl font-bold mb-2">PopX account</h2>
        <p className="text-gray-500 text-sm mb-4 leading-snug">
          Lorem ipsum dolor sit amet,<br /> consectetur adipiscing elit,
        </p>

        {/* Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Email */}
          <div className="flex flex-col w-full">
            <label
              htmlFor="email"
              className="text-[#6c25ff] text-xs font-semibold relative top-2 ml-[7px] px-[3px] bg-[#f9fafb] w-fit"
            >
              Email Address:
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email address"
              className="border-gray-200 px-[10px] py-[11px] text-sm bg-[#f9fafb] border-2 rounded-[5px] w-full focus:outline-none placeholder:text-black/40"
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col w-full">
            <label
              htmlFor="password"
              className="text-[#6c25ff] text-xs font-semibold relative top-2 ml-[7px] px-[3px] bg-[#f9fafb] w-fit"
            >
              Password:
            </label>
            <input
              id="password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="border-gray-200 px-[10px] py-[11px] text-sm bg-[#f9fafb] border-2 rounded-[5px] w-full focus:outline-none placeholder:text-black/40"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isDisabled}
            className={`w-full py-2 rounded-md font-medium text-white mt-2 ${
              isDisabled
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-[#6c25ff] hover:bg-[#5a1de0]"
            }`}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
