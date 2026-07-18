import React from "react";
import { Link } from "react-router-dom";
import TaskCard from './TaskCard.jsx'
import '../App.css';

function TaskItem() {
   return <div className="task-items-cont">
   <div className="task-item-header">
   <h1>My Lists</h1>
   <p><Link className="task-item-link" to="/mylists"> View all </Link>
   </p>
   </div>
    <TaskCard limitedListcard={true}/>
   </div>
}


export default TaskItem;