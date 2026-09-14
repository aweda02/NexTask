import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import WeekCalendar from "../components/Calender.jsx";
import { GiHamburgerMenu } from "react-icons/gi";
import { useTaskContext } from "../context/TaskContext.jsx";
import { useSidebarContext } from "../context/SidebarContext.jsx";
import Sidebar from "../components/Sidebar.jsx";
import DescriptionItem from "../components/DescriptionItem.jsx";
import { formatDayMonth } from "../components/Time.jsx";
import { isToday } from "../utils/dateFilter.js";

function Today() {
 const { openSideBar } = useSidebarContext();
 const date = new Date();
 const { Data } = useTaskContext();

 const [openMenuId, setOpenMenuId] = useState(null);

 const todayTasks = Data.flatMap((list) =>
  list.tasks
   .filter((task) => isToday(task.dueDate))
   .map((task) => ({
    ...task,
    listId: list.id,
    title: list.title,
    color: list.color,
   })),
 );
// alert(JSON.stringify(todayTasks));

 return (
  <div className="gn_wrapper">
   <Sidebar />
   <section className="today-cont">
    <header className="today-header">
     <div
      className="tdy-toggle-btn"
      onClick={() => {
       openSideBar();
      }}
     >
      <GiHamburgerMenu />
     </div>
     <h1 className="tdy-header"> Today</h1>
    </header>

    <WeekCalendar
     onSelectDate={(date) => {
      setSelectedDate(date);
     }}
    />

    <div className="tdy-content">
     <span className="tdy-content-header">{`${formatDayMonth(Date.now())},${date.getFullYear()}`}</span>

     <div className="tdy-content-article">
      
   
   {todayTasks.map((task) => {
       return (
        <DescriptionItem
         key={task.taskid}
         id={task.listId}
         taskid={task.taskId}
         title={task.taskName}
         date={task.taskDate}
         time={task.dueDate}
         showTime={true}
         color={task.color}
         completed={task.completed}
         important={task.important}
         showTaskIcon={true}
         showDate={false}
         showcategory={true}
         category={task.title}
         isMenuOpen={openMenuId === task.taskId}
         onMenuToggle={() => {
          setOpenMenuId((prev) => (prev === task.taskId ? null : task.taskId));
         }}
         closeMenu={() => setOpenMenuId(null)}
         layout="details"
        />
       )
      })}
      
      

      
     </div>
    </div>
   </section>
   {/*navbar section*/}
   <Navbar />
  </div>
 );
}
export default Today;
