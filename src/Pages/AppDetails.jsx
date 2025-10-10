import React, { useState, useEffect } from "react";
import { useParams } from "react-router";
import useAppsData from "../Hooks/useAppsData";
import downloadImg from "../assets/icon-downloads.png"
import reviewsImg from "../assets/icon-review.png"
import ratingsImg from "../assets/icon-ratings.png"
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ToastContainer, toast } from 'react-toastify';
import Loading2 from "../Loading/Loading2";
import NotFound from "../Components/NotFound";


const AppDetails = () => {
  const { id } = useParams();
  console.log(id);

  
  const { apps,loading } = useAppsData();
  const app = apps.find((a) => a.id === Number(id));
  //   console.log(app);
  

  const { image, title, companyName,size, downloads, ratingAvg, reviews,ratings,description } = app || {};
  
  
  const [isInstall, setIsInstall] = useState(false);

useEffect(() => {
  const existingList = JSON.parse(localStorage.getItem("install")) || [];
  const alreadyInstalled = existingList.some((a) => a?.id === app?.id);
  if (alreadyInstalled) {
    setIsInstall(true);
  }
}, [app?.id]);

if (loading) return <Loading2 />

  if (!app) return <NotFound />

const haldleInstallApp = () => {
  const existingList = JSON.parse(localStorage.getItem("install")) || [];

  const isDuplicate = existingList.some((a) => a?.id === app.id);
  if (isDuplicate) {
    setIsInstall(true);
    return toast.warning(`${app.title} is Already Installed!⚠️`);
  }

  const updatedAppList = [...existingList, app];
  localStorage.setItem("install", JSON.stringify(updatedAppList));

  setIsInstall(true);
  toast.success(`${app.title}⚡has been successfully installed!🎉`);
};

  return (
    <div>
      <div>
        <div className="shadow-sm">
        <div className="flex flex-col md:flex-row gap-10 items-center container mx-auto my-6 p-5 mt-20">
      <div className="shadow-md p-3">
        <img className="md:h-60" src={image} alt="App" />
      </div>
      <div>
        <div className="border-b-1 border-gray-200 pb-5">
            <h2 className="text-3xl font-bold">{title}</h2>
            <p>Developed by <span className="text-purple-500 font-bold">{companyName}</span></p>
        </div>
        {/* count */}
        <div className="flex gap-10 justify-center items-center">
            <div className="mt-3">
                <img className="h-7" src={downloadImg} alt="" />
                <h4>Downloads</h4>
                <span className="text-2xl font-bold">{downloads}M</span>
            </div>
            <div className="mt-3">
                <img className="h-7" src={ratingsImg} alt="" />
                <h4>Rating</h4>
                <span className="text-2xl font-bold">{ratingAvg}</span>
            </div>
            <div className="mt-3">
                <img className="h-7" src={reviewsImg} alt="" />
                <h4>Reviews</h4>
                <span className="text-2xl font-bold">{reviews}K</span>
            </div>
        </div>
        <button
      onClick={haldleInstallApp}
      disabled={isInstall}
      className={`btn mt-5 ${
        isInstall
          ? "bg-green-500 cursor-not-allowed"
          : "bg-green-500 text-white hover:bg-green-600"
      }`}
    >
      {isInstall ? "Installed" : `Install Now (${size}MB)`}
    </button>
      </div>
    </div>
    </div>
      </div>
      {/* Rating Chart */}
      <div className="container mx-auto space-y-3">
  <h2 className="text-2xl font-semibold mb-4 px-3">Ratings</h2>
  <div className="flex items-center h-80 border-b-1 border-gray-200">
    
    <ResponsiveContainer width="100%" height={300}>
  <BarChart
    data={ratings}
    layout="vertical"
    margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
  >
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis type="number" />
    <YAxis dataKey="name" type="category" width={100} />
    <Tooltip />
    <Legend />
    <Bar barSize={30} dataKey="count" fill="#ff8811" />
  </BarChart>
</ResponsiveContainer>

  </div>
  <div className="mb-10 px-4">
    <h2 className="text-2xl font-semibold mb-4 ">Description</h2>
    <p className="mb-5">{description}</p>
    <p className="mb-5">{description}</p>
    <p>{description}</p>
  </div>

</div>
<ToastContainer 
  position="top-center"
/>
    </div>
  );
};

export default AppDetails;
