import CheckBox from "./CheckBox.jsx";
import { NavLink } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { useTaskContext } from "../context/TaskContext.jsx";
import { FaRegStar, FaArrowUpRightDots } from "react-icons/fa6";
import React, { useState } from "react";
import { HiDotsVertical } from "react-icons/hi";
import { PiDotsSixVerticalBold } from "react-icons/pi";
import { OpenMenu } from "./FloatingButton";
import { formatDayMonth, formatTime } from "./Time";
import "../App.css";
function DescriptionItem({
 title,
 color,
 id,
 taskid,
 subId,
 date,
 time,
 dueDate,
 completed,
 important,
 showTime,
 category,
 showcategory,
 showTaskIcon,
 showSubtaskIcon,
 showDate,
 isMenuOpen,
 onMenuToggle,
 closeMenu,
 layout = "dashboard",
}) {
 const { Data, setData } = useTaskContext();
 const listitem = Data.find((item) => item.id === Number(id));
 const taskitem = listitem?.tasks.find(
  (item) => item.taskId === Number(taskid),
 );

 function handleTaskImportant() {
  if (!listitem || !taskitem) return;
  const updatedData = Data.map((list) => {
   if (list.id !== listitem.id) return list;
   return {
    ...list,
    tasks: list.tasks.map((task) =>
     task.taskId === taskitem.taskId
      ? { ...task, important: !task.important }
      : task,
    ),
   };
  });
  setData(updatedData);
 }

 // const getDue = true;
 const getDue = dueDate <= Date.now();

 return (
  <>
   {layout === "dashboard" && (
    <div className="dh-discription-item">
     <CheckBox checked={completed} />
     <div>
      <div>
       <h4>
        {title.length > 12 ? title.slice(0, 13) + " " + "..." : title}
        {showcategory && (
         <span
          style={{
           color: color,
           backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9))`,
           backgroundColor: color,
          }}
         >
          {category}
         </span>
        )}
       </h4>
      </div>
      {showTime && <p>{formatTime(time)}</p>}
     </div>

     {important ? (
      <span className="star-icon">
       <FaStar className="star" />
      </span>
     ) : (
      <span className="star-icon">
       <FaRegStar className="star2" />
      </span>
     )}
    </div>
   )}

   {layout === "description" && (
    <div className="dh-discription-item">
     <CheckBox checked={completed} />
     <div>
      <div>
       <h4>{title}</h4>
       {showcategory && <span>{category}</span>}
      </div>
      {showTime && <p>{time}</p>}
     </div>

     {important && (
      <span className="star-icon">
       <FaStar className="star" />
      </span>
     )}
    </div>
   )}
   {layout === "descriptionHeader" && (
    <div className="descriptionHeader">
     <CheckBox checked={completed} />
     <div>
      <h4>{title}</h4>
      <div>
       <span style={{ backgroundColor: color }}>{category}</span>
      </div>
     </div>

     {important ? (
      <span className="star-icon">
       <FaStar />
      </span>
     ) : (
      <span className="star-icon1">
       <FaRegStar />
      </span>
     )}
    </div>
   )}

   {layout === "details" && (
    <div
     style={{
      textDecoration: completed ? "line-through" : "none",
      opacity: completed ? 0.55 : 1,
      transition: "all 0.2s ease",
     }}
     className="dt-discription-item "
    >
     {showSubtaskIcon && (
      <div className="dt-description-toggle dt_icon">
       <PiDotsSixVerticalBold />
      </div>
     )}
     {showTaskIcon && (
      <div className="dt-description-toggle dt_icon">
       <FaArrowUpRightDots />
      </div>
     )}

     <CheckBox checked={completed} id={id} taskId={taskid} subId={subId} />
     <NavLink
      className=" dt-description-link descriptionn-link"
      to={`/taskdetails/${id}/${taskid}`}
     >
      <div>
       <h6>{title}</h6>
       {showDate && (
        <p style={{ color: getDue ? "#DC2626" : color }}>
         {!getDue ? formatDayMonth(date) : "Overdue !!!"}
        </p>
       )}
       {showcategory && (
        <p
         style={{
          opacity: "0.10",
          backgroundColor: color,
          padding: "2px 5px",
         }}
        >
         {category}
        </p>
       )}
      </div>
     </NavLink>
     {showTime ? (
      <span
       style={{
        width: "50%",
        fontSize: "12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
       }}
      >
       {formatTime(time)}{" "}
      </span>
     ) : (
      <>
       <div className="dt-star-icon-cont" onClick={handleTaskImportant}>
        {important ? (
         <span className="dt-star-icon">
          <FaStar className="dt-star" />
         </span>
        ) : (
         <span className="dt-star-icon2">
          <FaRegStar className="dt-star" />
         </span>
        )}
       </div>

       <div className="dt-description-toggle">
        <HiDotsVertical
         onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onMenuToggle();
         }}
        />

        {isMenuOpen && (
         <OpenMenu
          id={id}
          taskid={taskid}
          subId={subId}
          closeMenu={closeMenu}
         />
        )}
       </div>
      </>
     )}
    </div>
   )}
  </>
 );
}

export default DescriptionItem;
