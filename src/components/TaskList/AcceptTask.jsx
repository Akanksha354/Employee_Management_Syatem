import React from "react";

const AcceptTask = ({data}) => {
  return (
    <div className="flex-shrink-0 h-full w-[300px] p-5 bg-cyan-700 rounded-xl shadow-lg shadow-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/50">
      <div className="flex justify-between items-center">
        {/* <h3 className="bg-red-600  px-3 py-1 text-cyan-100  rounded text-sm">{data.category}</h3> */}
        <h3 className="bg-rose-500 px-3 py-1 rounded text-sm text-rose-100 shadow-md shadow-rose-300/50">{data.category}</h3>
        <h4 className="text-sm text-cyan-100">{data.date}</h4>
      </div>
      <h2 className="mt-5 text-2xl text-cyan-100 font-semibold">{data.title}</h2>
      <p className="text-sm mt-2 text-cyan-100">
        {data.description}
      </p>
      <div className="flex justify-between mt-4">
        <button className="bg-green-500 py-1 text-cyan-100 px-2 text-sm ">
          Mark as Completed
        </button>
        <button className="bg-red-500 py-1 text-cyan-100 px-2 text-sm">Mark as Failed</button>
      </div>
    </div>
  );
};

export default AcceptTask;
