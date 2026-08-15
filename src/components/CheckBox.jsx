import React, { useState } from "react";
import { useTaskContext } from "../context/TaskContext.jsx";
import "../App.css";

function CheckBox({ checked, id, taskId, subId }) {
 const { Data, setData } = useTaskContext();
 const listitem = id ? Data.find(item => item.id === Number(id)) : null;

 const taskitem = listitem?.tasks.find(item => item.taskId === Number(taskId));

 // function handleTaskComplete() {
 //  if (!listitem || !taskitem) return;

 //  const updatedData = Data.map(list => {
 //   if (list.id !== listitem.id) return list;

 //    const updatedData = list.tasks.map(task =>
 //     task.taskId === taskitem.taskId
 //      ? { ...task,
 //      completed: !task.completed
 //      } // Toggle completion status
 //      : task
 //    )

 //   return {
 //    ...list,
 //    tasks: updatedData
 //   };

 //  });
 //  setData(updatedData);
 // }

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
     updatedSubTasks.length >= 1 ?
     updatedSubTasks.every(sub => sub.completed): false

     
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
   <input type="checkbox" checked={checked} onChange={checkChange} />
   <span className="checkmark"></span>
  </label>
 );
}

export default CheckBox;
