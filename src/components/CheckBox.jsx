import React, { useState } from "react";
import { useTaskContext } from "../context/TaskContext.jsx";
import "../App.css";

function CheckBox({ checked, id, taskId, subId }) {
 const { Data, setData } = useTaskContext();
 const listitem = id ? Data.find(item => item.id === Number(id)) : null;
 const taskitem = listitem?.tasks.find(item => item.taskId === Number(taskId));

 let completedCount = taskitem?.subTasks.filter(sub => sub.completed).length;
 let uncompletedCount = taskitem?.subTasks.filter(sub => !sub.completed).length;
 let allsubCount = taskitem?.subTasks.length;

 const getPercent = Math.floor((completedCount / allsubCount) * 100);

 const isIndeterminate =
  subId === undefined && completedCount > 0 && completedCount < allsubCount;

 function handleTaskComplete() {
  if (!listitem || !taskitem) return;

  const updatedData = Data.map(list => {
   if (list.id !== listitem.id) return list;

   return {
    ...list,
    tasks: list.tasks.map(task => {
     if (task.taskId !== taskitem.taskId) return task;

     const newCompleted = !task.completed;

     return {
      ...task,
      completed: newCompleted,
      subTasks: task.subTasks.map(sub => ({
       ...sub,
       completed: newCompleted
      }))
     };
    })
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

     const updatedSubTasks = task.subTasks.map(sub =>
      sub.subTaskId === Number(subId)
       ? { ...sub, completed: !sub.completed }
       : sub
     );

     const allCompleted =
      updatedSubTasks.length >= 1
       ? updatedSubTasks.every(sub => sub.completed)
       : false;

     return {
      ...task,
      completed: allCompleted,
      subTasks: updatedSubTasks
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
   {isIndeterminate ? (
    <div
     style={{
      display: "block",
      backgroundColor: "white",
      position: "relative",
      width: "25px",
      height: "25px",
      borderRadius: "50%",
      overflow: "hidden",
      border:'1px solid rgba(0,0,0,0.4)'
     }}
    >
     <span
     className="progress-fill"
      style={{
  display: "block",
  width: `${getPercent}%`,
  height: "100%",
  backgroundColor: listitem.color,
  borderRadius: "inherit",
  transition: "width 0.35s ease-out",
}}
     ></span>
    </div>
   ) : (
    <>
     <input type="checkbox" checked={checked} onChange={checkChange} />
     <span className="checkmark"></span>
    </>
   )}
  </label>
 );
}

export default CheckBox;
