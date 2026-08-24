import Navbar from "../components/Navbar.jsx";
import WeekCalendar from "../components/Calender.jsx";
import { GiHamburgerMenu } from "react-icons/gi";
import { useSidebarContext } from "../context/SidebarContext.jsx";
import Sidebar from "../components/Sidebar.jsx";
import DescriptionItem from "../components/DescriptionItem.jsx";
import { formatDayMonth } from "../components/Time.jsx";

function Today() {
 const { openSideBar } = useSidebarContext();
 const date = new Date();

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
     <span className="tdy-content-header">{`Today . ${formatDayMonth(Date.now())},${date.getFullYear()}`}</span>
     
     <div>
      {/*{tasks.map((task, index) => {
      return (
       <DescriptionItem
        key={index}
        id={id}
        taskid={task.taskId}
        title={task.taskName}
        date={task.taskDate}
        color={color}
        completed={task.completed}
        important={task.important}
        showTaskIcon={true}
        showDate={true}
        isMenuOpen={openMenuId === task.taskId}
        onMenuToggle={() => {
         setOpenMenuId((prev) => (prev === task.taskId ? null : task.taskId));
        }}
        closeMenu={() => setOpenMenuId(null)}
        layout="details"
       />
      );
     })}*/}
     </div>
     
    </div>
    
   </section>
   {/*navbar section*/}
   <Navbar />
  </div>
 );
}
export default Today;
