import React from 'react';
import downloadImage from "../assets/icon-downloads.png";
import ratingImage from "../assets/icon-ratings.png";
import { Link } from 'react-router';

const AllCard = ({app}) => {

    const {id, image, title,ratingAvg, downloads, imageAlt} = app

    return (
        <Link to={`/apps/${id}`}>
            <div className="bg-white p-5 space-y-2 rounded-md hover:scale-105  transition ease-in-out">
            <img
              className="h-50 w-full object-contain"
              src={image}
              alt={imageAlt}
            />
            <h2>{title}</h2>
            <div className="flex justify-between">
              <div className="flex gap-1 items-center bg-green-100 px-2 rounded-md">
                <img className="w-4" src={downloadImage} alt="" />
                <span>{downloads}M</span>
              </div>
              <div className="flex gap-1 items-center bg-orange-100 px-2 rounded-md">
                <img className="w-4" src={ratingImage} alt="" />
                <span>{ratingAvg}</span>
              </div>
            </div>
          </div>
        </Link>
    );
};

export default AllCard;