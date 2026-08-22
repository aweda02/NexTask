import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import iconMap from "./IconMap";
import { Alert, OpenMenu, DeleteModal } from "./FloatingButton";
import { useFloatingButtonContext } from "../context/FloatingButtonContext.jsx";
import { useTaskContext } from "../context/TaskContext.jsx";
import { useSearchContext } from "../context/SearchContext.jsx";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import "../App.css";

function TaskCard({ limitedListcard, showSearchCount }) {
 const { Data, setData } = useTaskContext();

 const { searching } = useSearchContext();

 // delete,edit alert,modal function
 const { menu, deleteTarget, setMenu } = useFloatingButtonContext();

 const [activeIndex, setActiveIndex] = useState(null);

 function clicktask(index) {
  setActiveIndex(index);
 }

 const [menuIndex, setmenuIndex] = useState(null);

 function clickInfo(index) {
  setmenuIndex(index);
 }

 // return no list is data is empty
 var getDataLength = Data.length;
 if (!getDataLength > 0) {
  return <p className="search-count">No List found ... create new list</p>;
 }

 const searchTerm = searching.trim().toLowerCase();

 const searchLogic = Data.filter((item) =>
  item.title.toLowerCase().includes(searchTerm),
 );

 const searchCount = searchLogic.length;

 const taskList = limitedListcard ? Data.slice(0, 5) : Data;

 const filterData = searchTerm ? searchLogic : taskList;

 if (!filterData.length > 0) {
  return <p className="search-count">No results found!!! </p>;
 }

 return (
  <>
   {searchTerm && showSearchCount && (
    <p className="search-count">
     {searchCount}-{searchCount > 1 ? "items" : "item"} match your search
    </p>
   )}

   {/* map task card */}
   {filterData.map((data, index) => {
    // const Icon = data.icon
    const Icon = iconMap[data.icon];
    var countTasks = data.tasks.length;
    var CompletedTasks = data.tasks.filter((item) => item.completed === true);
    var countCompletedTasks = CompletedTasks.length;

    var calParcentage =
     countTasks > 0 ? Math.round((countCompletedTasks / countTasks) * 100) : 0;

    const parts = data.title.split(new RegExp(`(${searchTerm})`, "gi"));

    return (
     <NavLink
      key={index}
      className={`${searchTerm.length >= 1 ? "search-result" : ""} card-link`}
      to={`/ListDetails/${data.id}`}
     >
      <div
       className={`card ${activeIndex === index ? "active-card" : ""} `}
       id={data.id}
       onMouseEnter={() => setActiveIndex(index)}
       onMouseLeave={() => {
        setActiveIndex(null);
        clickInfo(null);
       }}
       onClick={() => clicktask(index)}
      >
       <span
        style={{
         backgroundColor: activeIndex === index ? "white" : data.color,
         color: data.color,
        }}
        className="active-info"
        onClick={(e) => {
         e.preventDefault();
         e.stopPropagation();
         setMenu(!menu);
         setActiveIndex(index);
         clickInfo(index);
        }}
       ></span>
       {menuIndex === index && menu && <OpenMenu id={data.id} />}
       <span
        style={{
         backgroundColor: activeIndex === index ? "white" : data.color,
         color: activeIndex === index ? "rgba(0, 0, 0, 0.4)" : "",
        }}
        className="title-marker"
       >
        {" "}
        {Icon ? <Icon /> : null}
       </span>
       <h3
        style={{
         color: activeIndex === index ? "white" : data.color,
        }}
       >
        {parts.map((part, index) =>
         part.toLowerCase() === searchTerm.toLowerCase() ? (
          <span
           className={searchTerm.length > 0 ? "search-match" : ""}
           key={index}
          >
           {part}
          </span>
         ) : (
          part
         ),
        )}

        {/*{data.title}*/}
       </h3>
       <p>
        {countTasks} {countTasks > 1 ? "tasks" : "task"}
       </p>
       <div className="card-status">
        {calParcentage === 0 ? "0% completed" : `${calParcentage} % completed`}
       </div>
       <div className="card-progress-bar">
        <span
         style={{
          width: `${calParcentage}%`,
          backgroundColor: activeIndex === index ? "white" : data.color,
         }}
         className="card-bar"
        ></span>
       </div>
      </div>
     </NavLink>
    );
   })}
  </>
 );
}

export default TaskCard;
