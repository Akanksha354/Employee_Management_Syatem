import React from "react";

const CompleteTask = ({data}) => {
  return (
    <div className="flex-shrink-0 h-full w-[300px] p-5 bg-cyan-700 shadow-lg shadow-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/50 rounded-xl">
      <div className="flex justify-between items-center">
        {/* <h3 className="bg-red-600 px-3 text-cyan-100 py-1 rounded text-sm">{data.category}</h3> */}
        <h3 className="bg-rose-500 px-3 py-1 rounded text-sm text-rose-100 shadow-md shadow-rose-300/50">{data.category}</h3>
        <h4 className="text-sm text-cyan-100">{data.date}</h4>
      </div>
      <h2 className="mt-5 text-2xl text-cyan-100 font-semibold">{data.title}</h2>
      <p className="text-sm mt-2 text-cyan-100">
        {data.description}
      </p>
      <div className="flex justify-between mt-4">
        <button className=" text-cyan-100 bg-green-500 px-2 text-sm py-1">Complete</button>
      </div>
    </div>
  );
};

export default CompleteTask;
