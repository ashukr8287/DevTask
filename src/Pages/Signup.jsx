import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  let navigate=useNavigate()
  const [form, setForm] = useState({
    fullname: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup Data:", form);
    navigate("/profile")

    // 👉 yaha backend API call kar sakte ho
  };

  return (
    <div className="h-full w-full px-6 lg:pt-10 pt-5">
      <div>
        <h2 className="text-2xl font-bold mb-1">Create your</h2>
        <h2 className="text-2xl font-bold mb-6">PopX account</h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="flex flex-col w-full">
            <label
              htmlFor="fullname"
              className="text-purple-600 text-xs font-semibold relative top-2 ml-[7px] px-[3px] bg-[#f9fafb] w-fit"
            >
              Full Name*
            </label>
            <input
              id="fullname"
              type="text"
              name="fullname"
              value={form.fullname}
              onChange={handleChange}
              placeholder="Marry Doe"
              className="border-gray-200 px-[10px] py-[11px] text-sm bg-[#f9fafb] border-2 rounded-[5px] w-full focus:outline-none placeholder:text-black/40"
              required
            />
          </div>

          {/* Phone Number */}
          <div className="flex flex-col w-full">
            <label
              htmlFor="phone"
              className="text-purple-600 text-xs font-semibold relative top-2 ml-[7px] px-[3px] bg-[#f9fafb] w-fit"
            >
              Phone number*
            </label>
            <input
              id="phone"
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="9876543210"
              className="border-gray-200 px-[10px] py-[11px] text-sm bg-[#f9fafb] border-2 rounded-[5px] w-full focus:outline-none placeholder:text-black/40"
              required
            />
          </div>

          {/* Email */}
          <div className="flex flex-col w-full">
            <label
              htmlFor="email"
              className="text-purple-600 text-xs font-semibold relative top-2 ml-[7px] px-[3px] bg-[#f9fafb] w-fit"
            >
              Email address*
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="marry@example.com"
              className="border-gray-200 px-[10px] py-[11px] text-sm bg-[#f9fafb] border-2 rounded-[5px] w-full focus:outline-none placeholder:text-black/40"
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col w-full">
            <label
              htmlFor="password"
              className="text-purple-600 text-xs font-semibold relative top-2 ml-[7px] px-[3px] bg-[#f9fafb] w-fit"
            >
              Password*
            </label>
            <input
              id="password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="********"
              className="border-gray-200 px-[10px] py-[11px] text-sm bg-[#f9fafb] border-2 rounded-[5px] w-full focus:outline-none placeholder:text-black/40"
              required
            />
          </div>

          {/* Company Name */}
          <div className="flex flex-col w-full">
            <label
              htmlFor="company"
              className="text-purple-600 text-xs font-semibold relative top-2 ml-[7px] px-[3px] bg-[#f9fafb] w-fit"
            >
              Company name
            </label>
            <input
              id="company"
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="Marry Doe"
              className="border-gray-200 px-[10px] py-[11px] text-sm bg-[#f9fafb] border-2 rounded-[5px] w-full focus:outline-none placeholder:text-black/40"
            />
          </div>

          {/* Agency */}
          <div>
            <label className="block text-sm font-medium text-purple-600 mb-1">
              Are you an Agency?*
            </label>
            <div className="flex items-center space-x-6">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={form.agency === "yes"}
                  onChange={handleChange}
                  className="text-purple-600"
                />
                <span>Yes</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={form.agency === "no"}
                  onChange={handleChange}
                  className="text-purple-600"
                />
                <span>No</span>
              </label>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 lg:mt-15 mt-5 rounded-md font-medium hover:bg-purple-700"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
