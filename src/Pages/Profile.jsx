import React from "react";
import { FaCamera } from "react-icons/fa";

function Profile({email,name}) {
  return (
    <div className="h-full w-full ">
      <div className="text-xl   px-6 font-semibold py-5">Account Settings</div>
      <div className="bg-gray-100  px-6 py-2  border-b border-gray-400" style={{ borderBottomStyle: "dashed" }}>
        <div className="flex gap-3">
          <div className="relative">
            <img src={"https://a.storyblok.com/f/191576/1176x882/f95162c213/profile_picture_hero_before.webp" || null} className="h-18 w-18 rounded-full" alt="" />
            <div className=" p-1 bg-purple-500 rounded-full absolute bottom-2 right-0"><FaCamera  className="text-white text-xs"/></div>
          </div>
          <div className=" content-center"
          ><p className="text-sm font-bold">{name || "User"}</p>
          <p className="text-sm">{email || "example@gmail.com"}</p></div>
        </div>
        <div className="mt-6 mb-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo quia exercitationem nulla corrupti, officia rem veritatis ut pariatur!
        </div>
      </div>
    </div>
  );
}

export default Profile;
