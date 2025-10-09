import React from "react";
import notFoundImage from "../assets/App-Error.png";
import { useNavigate } from "react-router";

const NotFound = () => {

  const navigate = useNavigate();

  return (
    <div className="">
      <div className="text-center mt-10">
        <img className="inline mb-4" src={notFoundImage} alt="" />
        <h2 className="text-3xl font-bold">OPPS!! APP NOT FOUND</h2>
        <p>
          The App you are requesting is not found on our system. please try
          another apps
        </p>
      </div>
      <div className="flex justify-center items-center mt-5 pb-5">
          <button onClick={()=> navigate(-1)} className="text-center btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">Go Back</button >
        </div>
    </div>
  );
};

export default NotFound;
