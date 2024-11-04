import React from "react";
import { FaCartPlus } from "react-icons/fa";
import { GiSelfLove } from "react-icons/gi";
import banner_pic from "../../../public/banner.jpg";
const Navber = () => {
  return (
    <div className="obsulate">
      <div className="navbar bg-base-100">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              <li>
                <a>Home</a>
              </li>
              <li>
                <a>Statistics</a>
              </li>
              <li>
                <a>Dashboard</a>
              </li>
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">Gadget Heaven</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <a>Home</a>
            </li>
            <li>
              <a>Statistics</a>
            </li>
            <li>
              <a>Dashboard</a>
            </li>
          </ul>
        </div>
        <div className="navbar-end gap-8">
          <a className="btn">
            cart
            <FaCartPlus />
          </a>
          <a className="btn">
            wishlist
            <GiSelfLove />
          </a>
        </div>
      </div>
      {/* nav er porer banner ta upre kore jeita ache seita */}
      <div className="text-center bg-blue-400 rounded-xl text-white p-10 pt-20 space-y-4 h-[600px]">
        <h2 className="text-4xl">
          Upgrade Your Tech Accessorize with <br /> Gadget Heaven Accessories
        </h2>
        <p className="text-xl font-bold">
          Explore the latest gadgets that will take your experience to the next
          level. From smart devices to <br /> the coolest accessories, we have
          it all!
        </p>
        <button className="bg-white text-black rounded-xl p-3 ">
          Shop Now
        </button>
      </div>
      {/* nicher pic ta */}
      <div className="relative w-[400px] inset-x-10 -inset-y-20  md:inset-x-72 md:-inset-y-52 md:w-[1000px]">
        <img className="rounded-2xl w-[700px] " src={banner_pic} alt="" />
      </div>
    </div>
  );
};

export default Navber;
