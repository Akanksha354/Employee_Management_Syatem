import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const [userData,setUserData] = useContext(AuthContext);
  return (
    <div className="p-5 bg-[#1c1c1c] rounded mt-5">
      <div className="bg-red-400 mb-2 py-2 px-4 flex justify-between rounded">
        <h2 className="text-lg font-medium w-1/5 ">Employee Name</h2>
        <h3 className="text-lg font-medium w-1/5 ">New Task</h3>
        <h5 className="text-lg font-medium w-1/5 ">Active Task</h5>
        <h5 className="text-lg font-medium w-1/5 ">Completed</h5>
        <h5 className="text-lg font-medium w-1/5 ">Failed</h5>
      </div>
      <div className="">
        {userData.map(function (elem,idx) {
          return (
            <div key={idx} className="border-2 border-teal-500 mb-2 py-2 px-4 flex justify-between rounded">
              <h2 className="text-lg font-medium w-1/5 ">{elem.firstName}</h2>
              {/* <h3 className='text-lg font-medium w-1/5 text-blue-400'>{elem.taskCount.newTask}</h3>
            <h5 className='text-lg font-medium w-1/5 text-yellow-400'>{elem.taskCount.active}</h5>
            <h5 className='text-lg font-medium w-1/5 text-white'>{elem.taskCount.completed}</h5>
            <h5 className='text-lg font-medium w-1/5 text-red-600'>{elem.taskCount.failed}</h5> */}
              <h3 className="text-lg font-medium w-1/5 text-indigo-400">
                {elem.taskCount.newTask}
              </h3>{" "}
              {/* New Task → Soft Indigo */}
              <h5 className="text-lg font-medium w-1/5 text-emerald-500">
                {elem.taskCount.active}
              </h5>{" "}
              {/* Active → Calm Emerald */}
              <h5 className="text-lg font-medium w-1/5 text-green-500">
                {elem.taskCount.completed}
              </h5>{" "}
              {/* Completed → Gentle Green */}
              <h5 className="text-lg font-medium w-1/5 text-rose-400">
                {elem.taskCount.failed}
              </h5>{" "}
              {/* Failed → Muted Rose */}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllTask;
