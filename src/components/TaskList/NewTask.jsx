import React from "react";

const NewTask = ({data}) => {
  console.log(data);
  return (
    <div className="flex-shrink-0 h-full w-[300px] p-5 bg-cyan-700 shadow-lg shadow-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/50 rounded-xl">
      <div className="flex justify-between items-center">
        {/* <h3 className="bg-red-600 px-3 py-1 rounded text-sm text-cyan-100">{data.category}</h3> */}
        <h3 className="bg-rose-500 px-3 py-1 rounded text-sm text-rose-100 shadow-md shadow-rose-300/50">{data.category}</h3>
        <h4 className="text-sm text-cyan-100">{data.taskDate}</h4>
      </div>
      <h2 className="mt-5 text-2xl font-semibold text-cyan-100">{data.taskTitle}</h2>
      <p className="text-sm mt-2 text-cyan-100">
        {data.taskDescription}
      </p>
      <div className="flex justify-between mt-4">
        <button className="bg-green-500 py-1 px-2 text-sm text-cyan-100">Accept Task</button>
      </div>
    </div>
  );
};

export default NewTask;
