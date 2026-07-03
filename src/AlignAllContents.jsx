import React, { useState } from "react";
import Commonbtn from "./Commoncomponents/Commonbtn";
import Commoninputbox from "./Commoncomponents/Commoninputbox";
import Taskdata from "./Taskdata";
import Apicalling from "./Apicalling";

const AlignAllContents = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Learn React hooks",
      description: "Build a small CRUD example.",
    },
    {
      id: 2,
      title: "Create components",
      description: "Split form and list into separate components.",
    },
  ]);

  const addTask = () => {
    if (!title || !description) {
      alert("Please enter title and description");
      return;
    }

    if (editingId) {
      const updatedTasks = tasks.map((task) =>
        task.id === editingId
          ? {
              ...task,
              title,
              description,
            }
          : task,
      );

      setTasks(updatedTasks);
      setEditingId(null);
    } else {
      const newTask = {
        id: Date.now(),
        title,
        description,
      };

      setTasks([...tasks, newTask]);
    }

    setTitle("");
    setDescription("");
  };

  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditingId(task.id);
  };

  return (
    <div className="w-[40%] border border-gray-300 bg-white p-8 rounded-[10px]">
      <div className="text-[30px] font-bold">
        <h1>Simple CRUD App</h1>
      </div>

      <div>
        <h3 className="p-3 font-bold">Title</h3>
        <Apicalling setTitle={setTitle} setDescription={setDescription} />

        <Commoninputbox
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div>
        <h3 className="p-2 font-bold">Description</h3>
        {/* <Apicalling/> */}
        <Commoninputbox
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="mt-3" onClick={addTask}>
        <Apicalling setTitle={setTitle} setDescription={setDescription} />
        <Commonbtn
          text={editingId ? "Update Task" : "Add Task"}
          color={"bg-blue-700 text-white"}
          hovercolor={"hover:bg-gray-600"}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="text-[25px] font-bold p-3">Task List</div>

      <Taskdata tasks={tasks} setTasks={setTasks} editTask={editTask} />
      <div>
        <Apicalling />
      </div>
    </div>
  );
};

export default AlignAllContents;
