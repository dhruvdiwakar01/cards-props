import React from "react";
import { Instagram, Twitter } from "lucide-react";

const Card = (props) => {
  return (
    <div className="w-70 bg-gray-200 rounded-3xl overflow-hidden">

      <div className="relative h-28">
        <img
          src={props.bannerImage}
          alt="banner"
          className="w-full h-full object-cover rounded-2xl"
        />

        <button className="absolute top-3 right-3 bg-white text-sm px-3 py-1 rounded-full shadow">
          Follow +
        </button>

        <div className="absolute -bottom-10 left-1/2 transform -translate-x-[-50%]">
          <div className="p-1 rounded-full bg-white">
            <img
              src={props.profileImage}
              alt="profile"
              className="w-20 h-20 rounded-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="pt-14 px-5 text-center">
        <h3 className="text-lg font-semibold">{props.name}</h3>
        <p className="text-sm text-gray-500 mt-1">
         {props.about}
        </p>


        <div className="flex justify-between mt-6 pt-4">
          <div>
            <p className="font-semibold">{props.likes}</p>
            <p className="text-xs text-gray-500">Likes</p>
          </div>
          <div>
            <p className="font-semibold">{props.posts}</p>
            <p className="text-xs text-gray-500">Posts</p>
          </div>
          <div>
            <p className="font-semibold">{props.views}</p>
            <p className="text-xs text-gray-500">Views</p>
          </div>
        </div>

        <div className="flex justify-center gap-6 mt-5 pb-4 text-gray-500">
          <Instagram className="w-5 h-5 cursor-pointer hover:text-black" />
          <Twitter className="w-5 h-5 cursor-pointer hover:text-black" />
        </div>
      </div>
    </div>
  );
};

export default Card;
