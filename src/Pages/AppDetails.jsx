import React from "react";
import { useParams } from "react-router";
import useAppsData from "../Hooks/useAppsData";
import downloadImg from "../assets/icon-downloads.png"
import reviewsImg from "../assets/icon-review.png"
import ratingsImg from "../assets/icon-ratings.png"

const AppDetails = () => {
  const { id } = useParams();

  const { apps } = useAppsData();
  const app = apps.find((a) => a.id === Number(id));
//   console.log(app);

  const { image, title, companyName,size, downloads, ratingAvg, reviews } = app || {};

  const haldleInstallApp = ()=>{
    const existingList = JSON.parse(localStorage.getItem('install'))
    console.log(existingList);
    let updatedAppList = []
    if(existingList){
        const isDuplicate = existingList.some(a=> a.id === app.id)
        if(isDuplicate) return alert("This App Already Installed")
         updatedAppList  = [...existingList, app]
    }
    else{
        updatedAppList.push(app)
    }
    localStorage.setItem('install', JSON.stringify(updatedAppList))
  }

  return (
    <div className="shadow-sm">
        <div className="flex gap-10 items-center container mx-auto my-6 p-5">
      <div className="shadow-md p-3">
        <img className="h-80" src={image} alt="App" />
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
                <h4>Downloads</h4>
                <span className="text-2xl font-bold">{ratingAvg}</span>
            </div>
            <div className="mt-3">
                <img className="h-7" src={reviewsImg} alt="" />
                <h4>Downloads</h4>
                <span className="text-2xl font-bold">{reviews}K</span>
            </div>
        </div>
        <button onClick={haldleInstallApp} className="btn bg-green-500 text-white mt-5">Install Now ({size}MB)</button>
      </div>
    </div>
    </div>
  );
};

export default AppDetails;
