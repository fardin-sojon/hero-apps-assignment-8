import React from "react";
import linkedinImg from "../../assets/linkedin.png"
import githubImg from "../../assets/github.png"
import facebookImg from "../../assets/fb.png"
import xImg from "../../assets/x.png"
import logoImg from "../../assets/logo.png"
import { NavLink } from "react-router";
import { FaAppStore, FaHome } from "react-icons/fa";
import { MdInstallDesktop } from "react-icons/md";


const Footer = () => {
  return (
    <div>
      <footer className="bg-black text-gray-300 px-8 py-12 ">
          <div className="flex justify-between items-center container mx-auto border-b-1 border-gray-100 pb-3">
            <div className="flex gap-1">
              <img className="h-7" src={logoImg} alt="" />
              <h3 className="text-white font-semibold mb-2">Hero.IO</h3>
            </div>

            <ul className="text-white flex gap-2">
              <li>
                <NavLink className="p-1 hover:text-purple-500" to="/home"><FaHome className="inline"/> Home</NavLink>
              </li>
              <li>
                <NavLink className="p-1 hover:text-purple-500" to="/apps"><FaAppStore className="inline" /> Apps</NavLink>
              </li>
              <li>
                <NavLink className="p-1 hover:text-purple-500" to="/installation"><MdInstallDesktop className="inline" /> Installation</NavLink>
              </li>
            </ul>

            <div>
              <h4 className="text-gray-300 font-semibold mb-2">Social Links⬇️</h4>
              <ul className="space-y-1 text-sm">
                <li className="flex gap-2">

                  <a target="_blank" href="https://www.facebook.com/fardinsojon"><img className="inline" src={facebookImg} alt="" /></a> 

                  <a href="https://www.linkedin.com/in/fardin-sojon"><img className="inline" src={linkedinImg} alt="" /></a> 

                  <a href="https://x.com/fardin_sojon"><img className="inline" src={xImg} alt="" /></a> 

                  <a href="https://github.com/fardin-sojon"><img className="inline" src={githubImg} alt="" /></a>
                </li>
              </ul>
            </div>
          </div>
          <div className="text-center text-gray-300 text-sm mt-8">
            Copyright © 2025 - All rights reserved.
          </div>
      </footer>
    </div>
  );
};

export default Footer;
