import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import { GiHamburgerMenu } from "react-icons/gi";
import { useTaskContext } from "../context/TaskContext.jsx";
import { useSidebarContext } from "../context/SidebarContext.jsx";
import Sidebar from "../components/Sidebar.jsx";
import DescriptionItem from "../components/DescriptionItem.jsx";
import { formatDayMonth } from "../components/Time.jsx";
import { isTomorrow, isFriday, isLater } from "../utils/dateFilter.js";
function Upcoming() {
 const { openSideBar } = useSidebarContext();
 const date = new Date();
 const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
 const today = new Date();

 const friday = new Date(today);

 const daysUntilFriday = (5 - today.getDay() + 7) % 7;

 friday.setDate(today.getDate() + daysUntilFriday);
 const fridayTimestamp = friday.getTime();

 const { Data } = useTaskContext();

 const [openMenuId, setOpenMenuId] = useState(null);

 const tomorrowTasks = Data.flatMap((list) =>
  list.tasks
   .filter((task) => isTomorrow(task.dueDate))
   .map((task) => ({
    ...task,
    listId: list.id,
    title: list.title,
    color: list.color,
   })),
 );
 const fridayTasks = Data.flatMap((list) =>
  list.tasks
   .filter((task) => isFriday(task.dueDate))
   .map((task) => ({
    ...task,
    listId: list.id,
    title: list.title,
    color: list.color,
   })),
 );
 const laterTasks = Data.flatMap((list) =>
  list.tasks
   .filter((task) => isLater(task.dueDate))
   .map((task) => ({
    ...task,
    listId: list.id,
    title: list.title,
    color: list.color,
   })),
 );

 return (
  <div className="gn_wrapper">
   <Sidebar />
   <section className="upcoming-cont">
    {/*  Header section*/}
    <header className="upcoming-header">
     <div
      className="upg-toggle-btn"
      onClick={() => {
       openSideBar();
      }}
     >
      <GiHamburgerMenu />
     </div>
     <h1 className="upg-header"> Upcoming</h1>
    </header>
    {/* End of Header section*/}

    {/* Content section*/}
    <div className="upg-content">
     {/* istomorrow section*/}
     <span className="upg-content-header">
      {`Tomorrow . ${formatDayMonth(tomorrow)},
  ${date.getFullYear()}`}
     </span>

     <div className="upg-content-article">
      {tomorrowTasks.map((task) => {
       return (
        <DescriptionItem
         key={task.taskid}
         id={task.listId}
         taskid={task.taskId}
         title={task.taskName}
         date={task.taskDate}
         color={task.color}
         completed={task.completed}
         important={task.important}
         showTaskIcon={true}
         showcategory={true}
         category={task.title}
         isMenuOpen={openMenuId === task.taskId}
         onMenuToggle={() => {
          setOpenMenuId((prev) => (prev === task.taskId ? null : task.taskId));
         }}
         closeMenu={() => setOpenMenuId(null)}
         layout="details"
        />
       );
      })}
     </div>
     {/* End of istomorrow section*/}

     {/* isfriday section*/}
     <span className="upg-content-header">
      {`Friday . ${formatDayMonth(fridayTimestamp)},
  ${date.getFullYear()}`}
     </span>

     <div className="upg-content-article">
      {fridayTasks.map((task) => {
       return (
        <DescriptionItem
         key={task.taskid}
         id={task.listId}
         taskid={task.taskId}
         title={task.taskName}
         date={task.taskDate}
         color={task.color}
         completed={task.completed}
         important={task.important}
         showTaskIcon={true}
         showcategory={true}
         category={task.title}
         isMenuOpen={openMenuId === task.taskId}
         onMenuToggle={() => {
          setOpenMenuId((prev) => (prev === task.taskId ? null : task.taskId));
         }}
         closeMenu={() => setOpenMenuId(null)}
         layout="details"
        />
       );
      })}
     </div>
     {/* End of isfriday section*/}

     {/* Later section*/}
     <span className="upg-content-header">Later.</span>

     <div className="upg-content-article">
      {laterTasks.map((task) => {
       return (
        <DescriptionItem
         key={task.taskid}
         id={task.listId}
         taskid={task.taskId}
         title={task.taskName}
         date={task.taskDate}
         color={task.color}
         completed={task.completed}
         important={task.important}
         showTaskIcon={true}
         showcategory={true}
         category={task.title}
         isMenuOpen={openMenuId === task.taskId}
         onMenuToggle={() => {
          setOpenMenuId((prev) => (prev === task.taskId ? null : task.taskId));
         }}
         closeMenu={() => setOpenMenuId(null)}
         layout="details"
        />
       );
      })}
     </div>
     {/* End of Later section*/}
    </div>
    {/* End of content section*/}
   </section>
   {/*navbar section*/}
   <Navbar />
  </div>
 );
}
export default Upcoming;
