import React from "react";
import Commonbtn from "./Commoncomponents/Commonbtn";

const Taskdata = ({ tasks, setTasks, editTask }) => {
  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(
      (task) => task.id !== id
    );

    setTasks(updatedTasks);
  };

  return (
    <div className="flex flex-col gap-4">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="border border-gray-300 p-3 rounded-[10px] bg-gray-100 flex justify-between items-center"
        >
          <div>
            <h2 className="text-[23px] font-bold">
              {task.title}
            </h2>

            <p className="text-[18px]">
              {task.description}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => editTask(task)}
              className="cursor-pointer"
            >
              <Commonbtn
                text={"Edit"}
                color={"bg-yellow-400 text-black"}
                hovercolor={"hover:bg-gray-600"}
              />
            </button>

            <button
              onClick={() => deleteTask(task.id)}
              className="cursor-pointer"
            >
              <Commonbtn
                text={"Delete"}
                color={"bg-red-500 text-white"}
                hovercolor={"hover:bg-gray-600"}
              />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Taskdata;