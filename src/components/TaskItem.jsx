import React from "react";
import { Link } from "react-router-dom";
import TaskCard from './TaskCard.jsx'
import { PiGridFourLight, PiGridNineThin } from "react-icons/pi";

import '../App.css';

function TaskItem() {
   return <div className="task-items-cont">
   <div className="task-item-header">
   <h1>My Lists</h1>
   {/* <div> */}
   <p><Link className="task-item-link" to="/mylists"> View all </Link>
   </p>
      {/* <PiGridFourLight/> */}
      {/* <PiGridNineThin/> */}
   {/* </div> */}
   </div>
   <div className="task-item-content">
    <TaskCard limitedListcard={true} />
    </div>
   </div>
}


export default TaskItem;