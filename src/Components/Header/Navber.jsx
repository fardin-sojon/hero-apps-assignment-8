import React from "react";
import logoImage from "../../assets/logo.png";
import githubPNG from "../../assets/github.png";
import { Link, NavLink } from "react-router";
import { FaAppStore, FaHome } from "react-icons/fa";
import { MdInstallDesktop} from "react-icons/md";

const Navber = () => {
  return (
    <div className="">
      <div className="bg-white shadow-sm fixed w-full z-1">
      <div className="navbar container mx-auto">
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
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink to="/home"><FaHome/> Home</NavLink>
              </li>
              <li>
                <NavLink to="/apps"><FaAppStore /> Apps</NavLink>
              </li>
              <li>
                <NavLink to="/installation"><MdInstallDesktop /> Installation</NavLink>
              </li>
            </ul>
          </div>
          <Link to="/home" className=" text-2xl font-bold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
            <img className="h-10 inline" src={logoImage} alt="" /> HERO.IO
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <NavLink to="/home"><FaHome/> Home</NavLink>
            </li>
            <li>
              <NavLink to="/apps"><FaAppStore /> Apps</NavLink>
            </li>
            <li>
              <NavLink to="/installation"><MdInstallDesktop /> Installation</NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <a
            href="https://github.com/fardin-sojon"
            className="btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]"
          >
            <img src={githubPNG} alt="" /> Contribute
          </a>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Navber;
