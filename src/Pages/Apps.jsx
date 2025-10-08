import React, { useState } from "react";
import useAppsData from "../Hooks/useAppsData";
import NotFound from "../Components/NotFound";
import AllCard from "../Components/AllCard";

const Apps = () => {
  const { apps } = useAppsData();
  const [search, setSearch] = useState("");

  const term = search.trim().toLocaleLowerCase();

  const searchApps = term
    ? apps.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : apps;

  // console.log(searchApps);

  return (
    <div className="bg-gray-100">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-bold pt-8">Our All Application</h2>
          <p>
            Explore All Apps on the Market developed by us. We code for Millions
          </p>
        </div>
        <div className="flex gap-2 flex-col-reverse md:flex-row justify-between items-center px-4 mt-5">
          <h4>({searchApps.length}) Apps Found</h4>
          <label className="input">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="search"
              required
              placeholder="Search Apps"
            />
          </label>
        </div>
      </div>

      {searchApps.length === 0? <NotFound></NotFound> : <div className=" grid md:grid-cols-2 lg:grid-cols-3 gap-5 xl:grid-cols-4 px-3 py-3 container mx-auto">
        {searchApps.map((app) => (
          <AllCard key={app} app={app}></AllCard>
        ))}
      </div>}
    </div>
  );
};

export default Apps;
