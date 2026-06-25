import React from "react";
import mainLogo from "../../assets/main-icon.png";
import { FaSearch } from "react-icons/fa";

const Header = () => {
  return (
    <div className="w-full text-sm bg-white">
      {/* top navbar */}
      <div className="px-4 md:px-8">
        <div className="max-w-screen-lg mx-auto  flex justify-between items-center py-4">
          {/* left part */}
          <div className="flex items-center space-x-4">
            <img
              src={mainLogo}
              alt="logo"
              className="h-8 object-contain cursor-pointer"
            />

            <div className="relative">
              <input
                type="text"
                placeholder="Search for movies,events and activities"
                className="border rounded border-gray-300 px-4 py-1.5 w-[400px] text-sm outline-none"
              />
              <FaSearch className="absolute right-2 top-2.5  text-gray-400" />
            </div>
          </div>
          {/* right part */}
          <div className="flex items-center space-x-6">
            <div className="text-sm font-medium cursor-pointer">
              Delhi &nbsp; ▼
            </div>
            <button className="bg-red-700 cursor-pointer text-white px-4 py-1.5 rounded text-sm ">
              Sign In
            </button>
          </div>
        </div>
      </div>
      {/* bottom navbar */}
      <div className="bg-gray-100 px-4 md:px-8">
        <div className="max-w-screen-lg mx-auto flex justify-between items-center py-2 text-gray-700">
          <div className=" flex items-center space-x-6 font-medium">
            <div className="cursor-pointer hover:text-red-500">Movies</div>
            <div className="cursor-pointer hover:text-red-500">Events</div>
            <div className="cursor-pointer hover:text-red-500">Streams</div>
            <div className="cursor-pointer hover:text-red-500">Plays</div>
            <div className="cursor-pointer hover:text-red-500">Sports</div>
            <div className="cursor-pointer hover:text-red-500">Activities</div>
          </div>
          <div className="flex items-center space-x-6 text-sm">
            <div className="cursor-pointer hover:underline">ListYourShow</div>
            <div className="cursor-pointer hover:underline">Offers</div>
            <div className="cursor-pointer hover:underline">Corporates</div>
            <div className="cursor-pointer hover:underline">Gift Cards</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
