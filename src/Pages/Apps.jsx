import React, { useState, useEffect } from "react";
import useAppsData from "../Hooks/useAppsData";
import NotFound from "../Components/NotFound";
import AllCard from "../Components/AllCard";
import LoadingSpinner from "../Loading/LoadingSpinner";
import Loading2 from "../Loading/Loading2";

const Apps = () => {
  const { apps, loading, error } = useAppsData();
  const [search, setSearch] = useState("");
  const [filteredApps, setFilteredApps] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);

  useEffect(() => {
    if (!apps) return;

    setSearchLoading(true);

    const timeout = setTimeout(() => {
      const term = search.trim().toLowerCase();

      const result = term
        ? apps.filter((app) =>
            app.title?.toLowerCase().includes(term)
          )
        : apps;

      setFilteredApps(result);
      setSearchLoading(false);
    }, 500);

    return () => clearTimeout(timeout);
  }, [search, apps]);

  if (loading) return <Loading2 />;
  if (!apps) return <NotFound />;

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-bold pt-8">Our All Application</h2>
          <p>Explore All Apps developed by us — we code for millions.</p>
        </div>

        {/* search bar */}
        <div className="flex gap-2 flex-col-reverse md:flex-row justify-between items-center px-4 mt-5">
          <h4>({filteredApps.length}) Apps Found</h4>
          <label className="input flex items-center gap-2 border rounded-md px-3 py-1 bg-white">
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
              placeholder="Search Apps"
              className="outline-none flex-1"
            />
          </label>
        </div>
      </div>

      {/* search result */}
      <div className="container mx-auto px-3 py-5">
        {searchLoading ? (
          <LoadingSpinner count={filteredApps.length} />
        ) : filteredApps.length === 0 ? (
          <NotFound />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredApps.map((app) => (
              <AllCard key={app.id} app={app} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Apps;
