import React from "react";
import Banner from "../Components/Banner";
import useAppsData from "../Hooks/useAppsData";
import Cards from "../Components/Cards";
import { Link } from "react-router";
import { ToastContainer} from 'react-toastify';
import Loading2 from "../Loading/Loading2";

const Home = () => {
  const { apps, loading, errer } = useAppsData();
  // console.log(apps);

  const featuredApps = apps.slice(0, 8)

  return (

    
    <div >
      {
        loading? <Loading2></Loading2> : 
        <div className="bg-gray-100">
        <Banner></Banner>

      <div className=" container mx-auto bg-gray-100">
        <div className="text-center mb-5 ">
          <h2 className="text-3xl font-bold mb-1 pt-10">Trending Apps</h2>
          <p>Explore All Trending Apps on the Market developed by us</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 xl:grid-cols-4 px-3">
          {
          featuredApps.map((app) => <Cards app={app} key={app.id}></Cards>)
          }
        </div>
        <div className="flex justify-center items-center mt-5 pb-5">
          <Link to="/apps" className="text-center btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">Show All</Link>
        </div>
      </div>
      <ToastContainer 
      position="top-center"
      />
      </div>
      }
    </div>
  );
};

export default Home;
