import React from "react";
import { BellIcon } from "@heroicons/react/24/outline";

const Navbar: React.FC = () => {
  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <div className="flex items-center space-x-4">
        <input
          type="text"
          placeholder="Search tasks..."
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition w-64"
        />
      </div>
      <div className="flex items-center space-x-6">
        <BellIcon className="h-6 w-6 text-gray-600 cursor-pointer hover:text-indigo-600 transition" />
        <div className="flex items-center space-x-2 cursor-pointer hover:bg-gray-100 px-3 py-1 rounded-lg transition">
          <img
            src="https://i.pravatar.cc/32"
            alt="avatar"
            className="h-8 w-8 rounded-full"
          />
          <span className="text-gray-700 font-medium">Josa</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
