import React, { useEffect, useState } from "react";
import downloadImg from "../assets/icon-downloads.png";
import ratingsImg from "../assets/icon-ratings.png";
import { ToastContainer, toast } from 'react-toastify';
import useAppsData from "../Hooks/useAppsData";
import Loading2 from "../Loading/Loading2";

const Installation = () => {
  const [installApp, setInstallApp] = useState([]);
  // console.log(installApp);

  const {loading} = useAppsData();
  // console.log(apps);


  const [sortOrder, setSortOrder] = useState("none");

  useEffect(() => {
    const installAppList = JSON.parse(localStorage.getItem("install"));
    if (installAppList) setInstallApp(installAppList);
  }, []);

  const sortedItem = (() => {
    if (sortOrder === "size-asc") {
      return [...installApp].sort((a, b) => a.downloads - b.downloads);
    } else if (sortOrder === "size-desc") {
      return [...installApp].sort((a, b) => b.downloads - a.downloads);
    } else {
      return installApp;
    }
  })();

  const handleRemove =(id)=>{
    const existingList = JSON.parse(localStorage.getItem('install')) || []

    let updatedAppList = existingList.filter(unstall=> unstall.id !== id)

    let unstallApp = installApp.find(install=>install.id = id)

    if(updatedAppList){
      toast.success(`${unstallApp.title}⚡is Unstalled successfully!`)
    }
    setInstallApp(updatedAppList)

    
    localStorage.setItem('install', JSON.stringify(updatedAppList))
  }

  return (
    <div className="">
      {
        loading? <Loading2></Loading2> : 
        <div className="bg-gray-100 min-h-157 pb-5">
          <div className="container mx-auto px-3 mt-15">
        <div className="text-center">
          <h3 className="text-3xl font-bold pt-8">Your Installed Apps</h3>
          <p>Explore All Trending Apps on the Market developed by uss</p>
        </div>

        <div className="flex justify-between items-center mt-5">
          <h3>({sortedItem.length}) Apps Found</h3>
          <label className="form-control max-w-xs">
            <select
              className="select select-bordered"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="none">Sort by Size</option>
              <option value="size-asc">Low-&gt;High</option>
              <option value="size-desc">High-&gt;Low</option>
            </select>
          </label>
        </div>
        <div className="space-y-3 my-3">
          {
            sortedItem.length === 0 ? <p className="text-center mt-10">You have no installed apps yet.</p> :
            sortedItem.map((install) => (
            <div
              key={install.id}
              className="flex items-center justify-between bg-white space-y-3 p-3 rounded-md mb-2"
            >
              <div>
                <div className="flex  gap-3 items-center">
                  <img className="h-15" src={install.image} alt="" />
                  <div className="">
                    <h3 className="font-semibold">{install.title}</h3>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <img className="h-4" src={downloadImg} alt="" />
                        <span>{install.downloads}M</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <img className="h-4" src={ratingsImg} alt="" />
                        <span>{install.ratingAvg}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>{install.size} MB</span>
                      </div>
                      <div></div>
                      <div></div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <button onClick={() => handleRemove(install.id)} className="btn bg-green-500 px-4 py-2 rounded-md text-white">
                  Unstall
                </button>
              </div>
            </div>
          ))
          }
        </div>
      </div>
        </div>
      }
      <ToastContainer 
      position="top-center"
      />
    </div>
  );
};

export default Installation;
