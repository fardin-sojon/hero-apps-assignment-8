import React from 'react';
import playStoreIcon from "../assets/playstore.png";
import appStoreIcon from "../assets/appstore.png";
import HeroPNG from "../assets/hero.png";

const Banner = () => {
    return (
        <div>
            <div>
      <div className="flex flex-col justify-center items-center space-y-5">
        <div className="text-center md:w-1/2 p-2 mx-auto">
          <h3 className="text-4xl font-bold mt-5 mb-2 mt-22">
            We Build <br />{" "}
            <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              Productive
            </span>{" "}
            Apps
          </h3>
          <p>
            At HERO.IO, we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting.Our goal is to turn your ideas
            into digital experiences that truly make an impact.
          </p>
        </div>
        <div className="flex gap-3">
          <a
            href="https://play.google.com/store/apps?hl=en"
            target="_blank"
            className="btn bg-white px-4 py-5 hover:bg-[#8A53ED] hover:text-white"
          >
            <img className='h-8' src={playStoreIcon} alt="" /> Google Play
          </a>
          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            className="btn bg-white px-6 py-5 hover:bg-[#8A53ED] hover:text-white"
          >
            <img className='h-8' src={appStoreIcon} alt="" /> App Store
          </a>
        </div>
        <img className="p-2" src={HeroPNG} alt="" />
      </div>

      {/* Trusted by Million, Built For You */}
      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] h-full text-center text-white space-y-4 p-10 mt-[-8px]">
        <h2 className="text-[26px] md:text-3xl font-bold mb-10">Trusted by Million, Built For You</h2>
        <div className="flex flex-col md:flex-row gap-7 md:gap-20 justify-center items-center">
          <div className="space-y-1">
            <p>Total Downloads</p>
            <h3 className="text-5xl font-bold">29.6M</h3>
            <p>21% more than last month</p>
          </div>
          <div className="space-y-1">
            <p>Total Reviews</p>
            <h3 className="text-5xl font-bold">906k</h3>
            <p>46% more than last month</p>
          </div>
          <div className="space-y-1">
            <p>Active Apps</p>
            <h3 className="text-5xl font-bold">130+</h3>
            <p>31 more will Launch</p>
          </div>
        </div>
      </div>
    </div>
        </div>
    );
};

export default Banner;