import React, { useState } from "react";
import { useTaskContext } from "../context/TaskContext.jsx";
import "../App.css";

function CheckBox({ checked, id, taskId, subId }) {
 const { Data, setData } = useTaskContext();
 const listitem = id ? Data.find(item => item.id === Number(id)) : null;

 const taskitem = listitem?.tasks.find(item => item.taskId === Number(taskId));
 // const { id: listItemId, tasks } = listitem;

 function handleTaskComplete() {
  if (!listitem || !taskitem) return;
  const updatedData = Data.map(list => {
   if (list.id !== listitem.id) return list;
   return {
    ...list,
    tasks: list.tasks.map(task =>
     task.taskId === taskitem.taskId
      ? { ...task, completed: !task.completed } // Toggle completion status
      : task
    )
   };
  });

  setData(updatedData);
 }

 function handlesubTaskComplete() {
  if (!listitem || !taskitem) return;
  const updatedData = Data.map(list => {
   if (list.id !== listitem.id) return list;
   return {
    ...list,
    tasks: list.tasks.map(task => {
     if (task.taskId !== taskitem.taskId) return task;
     return {
      ...task,
      subTasks: task.subTasks.map(sub =>
       sub.subTaskId === Number(subId)
        ? { ...sub, completed: !sub.completed } // Toggle completion status
        : sub
      )
     };
    })
   };
  });

  setData(updatedData);
 }

 function checkChange() {
  if (subId === undefined) {
   // alert(`${taskId}`);
   handleTaskComplete();
  } else {
   handlesubTaskComplete();
   // alert(`${taskId} subid ${subId}`);
  }
 }

 return (
  <label className="custom-checkbox">
   <input type="checkbox" checked={checked} onChange={checkChange} />
   <span className="checkmark"></span>
  </label>
 );
}

export default CheckBox;
