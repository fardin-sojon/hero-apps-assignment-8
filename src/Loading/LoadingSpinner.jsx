import React from "react";

const LoadingSpinner = ({count = 6}) => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 xl:grid-cols-4 px-3 mt-5">
      {Array.from({length: count}).map((_, i)=>
        <div key={i} className="flex flex-col gap-4">
        <div className="skeleton h-50 w-full"></div>
        <div className="skeleton h-4 w-28"></div>
        <div className="skeleton h-4 w-full"></div>
        <div className="skeleton h-4 w-full"></div>
        <div className="skeleton h-4 w-full"></div>
      </div>
    )}
    </div>
  );
};

export default LoadingSpinner;
