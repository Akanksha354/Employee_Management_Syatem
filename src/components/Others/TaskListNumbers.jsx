import React from "react";

const TaskListNumbers = ({ data }) => {
  return (
    <div className="flex mt-10 justify-between gap-5 screen">
      {/* <div className='py-6 px-9 rounded-xl  w-[45%] bg-red-400'>
        <h2 className='text-3xl font-semibold'>{data.taskCount.newTask}</h2>
        <h3 className='text-xl font-medium'>New Task</h3>
      </div>
      <div className='py-6 px-9 rounded-xl  w-[45%] bg-blue-400'>
        <h2 className='text-3xl font-semibold'>{data.taskCount.completed}</h2>
        <h3 className='text-xl font-medium'>Completed Task</h3>
      </div>
      <div className='py-6 px-9 rounded-xl  w-[45%] bg-purple-400'>
        <h2 className='text-3xl font-semibold'>{data.taskCount.active}</h2>
        <h3 className='text-xl font-medium'>Accepted Task</h3>
      </div>
      <div className='py-6 px-9 rounded-xl  w-[45%] bg-cyan-400'>
        <h2 className='text-3xl font-semibold'>{data.taskCount.failed}</h2>
        <h3 className='text-xl font-medium'>Failed Task</h3>
      </div> */}
      <div className="py-6 px-9 rounded-xl w-[45%] bg-teal-500 hover:bg-teal-600 transition-colors duration-300">
        <h2
          className="text-3xl font-semibold text-gray-800"
        >
          {data.taskCount.newTask}
        </h2>
        <h3
          className="text-xl font-medium text-gray-800"
        >
          New Task
        </h3>
      </div>

      <div className="py-6 px-9 rounded-xl w-[45%] bg-teal-500 hover:bg-teal-600 transition-colors duration-300">
        <h2
          className="text-3xl font-semibold text-gray-800"
        >
          {data.taskCount.completed}
        </h2>
        <h3
          className="text-xl font-medium text-gray-800"
        >
          Completed Task
        </h3>
      </div>

      <div className="py-6 px-9 rounded-xl w-[45%] bg-teal-500 hover:bg-teal-600 transition-colors duration-300">
        <h2
          className="text-3xl font-semibold text-gray-800"
        >
          {data.taskCount.active}
        </h2>
        <h3
          className="text-xl font-medium text-gray-800"
        >
          Accepted Task
        </h3>
      </div>

      <div className="py-6 px-9 rounded-xl w-[45%] bg-teal-500 hover:bg-teal-600 transition-colors duration-300">
        <h2
          className="text-3xl font-semibold text-gray-800"
        >
          {data.taskCount.failed}
        </h2>
        <h3
          className="text-xl font-medium text-gray-800"
        >
          Failed Task
        </h3>
      </div>
    </div>
  );
};

export default TaskListNumbers;
