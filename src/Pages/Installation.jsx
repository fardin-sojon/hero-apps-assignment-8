import React, { useEffect, useState } from "react";
import downloadImg from "../assets/icon-downloads.png";
import ratingsImg from "../assets/icon-ratings.png";

const Installation = () => {
  const [installApp, setInstallApp] = useState([]);

  const [sortOrder, setSortOrder] = useState("none");

  useEffect(() => {
    const installAppList = JSON.parse(localStorage.getItem("install"));
    if (installAppList) setInstallApp(installAppList);
  }, []);

  const sortedItem = (() => {
    if (sortOrder === "size-asc") {
      return [...installApp].sort((a, b) => a.size - b.size);
    } else if (sortOrder === "size-desc") {
      return [...installApp].sort((a, b) => b.size - a.size);
    } else {
      return installApp;
    }
  })();

  const handleRemove =(id)=>{
    const existingList = JSON.parse(localStorage.getItem('install')) || [];

    let updatedAppList = existingList.filter(unstall=> unstall.id !== id)

    setInstallApp(updatedAppList)

    
    localStorage.setItem('install', JSON.stringify(updatedAppList))
  }

  return (
    <div className="bg-gray-100 min-h-svh">
      <div className="container mx-auto px-3">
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
          {sortedItem.map((install) => (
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
                <button onClick={() => handleRemove(install.id)} className="btn bg-[#00D390] px-4 py-2 rounded-md text-white">
                  Unstall
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Installation;
