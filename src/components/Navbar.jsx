import React from "react";
import { Link } from "react-router-dom";
import {
  BellIcon,
  BellRingIcon,
  MenuIcon,
  Settings,
} from "lucide-react";
const Navbar = () => {
  return (
    <div className="md:flex gap-20 px-20 py-6 items-center justify-between bg-black text-white ">
      <div className="flex justify-between">
        <div className="flex gap-8">
          <nav>
            <MenuIcon />
          </nav>
          <h1 className="uppercase text-blue-300 font-semibold">
            Threat_Core V2.4
          </h1>
        </div>
        <button className="hover:cursor-pointer">
          <BellRingIcon />
        </button>
      </div>

      <Link className="hidden text-blue-300 text-3xl font-semibold">
        CyberGlobe
      </Link>
      <nav className="hidden md:flex gap-20 justify-between text-neutral-300 font-semibold ">
        <Link>Dashboard</Link>
        <Link>Threat Map</Link>
        <Link>Live Feed</Link>
        <Link>Intelligence</Link>
      </nav>

      <form className="hidden md:flex gap-10 " action="">
        <input
          className="md:px-10 border py-2 rounded-xl"
          type="search"
          placeholder="Search vectors"
        />
        <button className="md:hover:cursor-pointer">
          <BellIcon />
        </button>
        <button className="md:hover:cursor-pointer">
          <Settings />
        </button>
        <button className="md:bg-red-500 hover:cursor-pointer rounded-4xl w-10">
          avi
        </button>
      </form>
    </div>
  );
};

export default Navbar;
