import Header from "../components/Header.jsx";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import StatCard from "../components/StatCard.jsx";
import TaskItem from "../components/TaskItem.jsx";
import DescriptionItem from "../components/DescriptionItem.jsx";
import { useTaskContext } from "../context/TaskContext.jsx";
import { RiCalendarTodoFill } from "react-icons/ri";
import { CiStar, CiCircleCheck } from "react-icons/ci";
import { FaRegClock, FaArrowRightLong } from "react-icons/fa6";

import { Link } from "react-router-dom";
import "../App.css";

export default function Dashboard() {
 const { Data } = useTaskContext();
 const allTasks = Data.flatMap((list) =>
  list.tasks.map((task) => ({
   ...task,
   listId: list.id,
   title: list.title,
   color: list.color,
  })),
 );

 const recentTasks = [...allTasks]
  .sort((a, b) => b.taskDate - a.taskDate)
  .slice(0, 5);

 // alert(JSON.stringify(recentTasks));
 return (
  <div className="gn_wrapper">
   <Sidebar />
   <div className="dashboard">
    <Header />
    {/*statCard setion*/}
    <div className="stat-card-container">
     <StatCard
      icon={<RiCalendarTodoFill className="stat-card-icon" />}
      count="32"
      description="total"
      categories="task"
     />
     <StatCard
      icon={<CiCircleCheck className="stat-card-icon" />}
      count="06"
      description="Completed"
      categories="36%"
     />
     <StatCard
      icon={<FaRegClock className="stat-card-icon" />}
      count="46"
      description="Pending"
      categories="remaining"
     />
     <StatCard
      icon={<CiStar className="stat-card-icon" />}
      count="9"
      description="Important"
      categories="high priority"
     />
    </div>
    {/*end of statCard setion*/}

    {/*task setion*/}
    <TaskItem />
    {/*end of task setion*/}

    {/*fab section*/}
    <Link className="myl-header-link" to="/addtask/list">
     <button className="fab">+</button>
    </Link>
    {/*end of fab setion*/}

    <div
     style={{
      display: "flex",
      width: "100%",
      justifyContent: "space-between",
     }}
    >
     {/*Discription section*/}
     <div className="dh-descrption-cont ">
      <div className="dh-descrption-header">
       <h1>Recents Tasks</h1>
       <p>veiw all</p>
       <span>
        Veiw all task <FaArrowRightLong />
       </span>
      </div>

      {recentTasks.map((task) => {
       return (
        <DescriptionItem
         key={task.taskId}
         title={task.taskName}
         time={task.taskDate}
         completed={task.completed}
         important={task.important}
         showTime={true}
         category={task.title}
         color={task.color}
         showcategory={true}
        />
       );
      })}
     </div>

     {/* end of Discription section*/}

     {/*Discription section*/}
     <div className="dh-descrption-cont dh-none">
      <div className="dh-descrption-header">
       <h1>Activity</h1>
       <span>
        Veiw all task <FaArrowRightLong />
       </span>
      </div>

      {recentTasks.map((task) => {
       return (
        <DescriptionItem
         key={task.taskId}
         title={task.taskName}
         time={task.taskDate}
         completed={task.completed}
         important={true}
         showTime={true}
         category={task.title}
         color={task.color}
         showcategory={true}
        />
       );
      })}
     </div>
     {/* end of Discription section*/}
    </div>
   </div>

   {/*navbar section*/}
   <Navbar />
  </div>
 );
}

// export default function Dashboard() {
//   return <h1> hello world</h1>
// }
