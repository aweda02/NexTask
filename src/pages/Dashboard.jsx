import Header from '../components/Header.jsx'
import Navbar from '../components/Navbar.jsx'
import StatCard from '../components/StatCard.jsx'
import TaskItem from '../components/TaskItem.jsx'
import DescriptionItem from '../components/DescriptionItem.jsx';
import { RiCalendarTodoFill } from "react-icons/ri";
import { CiStar,CiCircleCheck } from "react-icons/ci";
import { FaRegClock } from "react-icons/fa6";
import { Link } from "react-router-dom";
import '../App.css';

export default function Dashboard() {
  return (
    <>
    <div className="dashboard">
      <Header/>
      {/*statCard setion*/}
      <div className="stat-card-container">
      <StatCard
      icon={ <RiCalendarTodoFill className="stat-card-icon"/>}
      count="46"
      description="total"
      categories="task"
      />
      <StatCard
      icon={ <CiCircleCheck className="stat-card-icon"/>}
      count="46"
      description="Completed"
      categories="36%"
      />
      <StatCard
      icon={<FaRegClock className="stat-card-icon"/>}
      count="46"
      description="Pending"
      categories="remaining"
      />
      <StatCard
      icon={<CiStar className="stat-card-icon"/>}
      count="46"
      description="Important"
      categories="high priority"
      />
      </div>
      {/*end of statCard setion*/}
       
      {/*task setion*/}
      <TaskItem/>
      {/*end of task setion*/}
       
        {/*fab section*/}
      <Link className="myl-header-link" to="/addtask/list">
      <button className="fab">+</button>
        </Link>
      {/*end of fab setion*/}
       
      {/*Discription section*/}
    <div className="dh-descrption-cont">
  <div className="dh-descrption-header"> 
    <h1>Recents Tasks</h1>
    <p>veiw all</p>
    </div>
      <DescriptionItem
      title="Review Project Require details"
      time="10:00AM"
      completed={false}
      important={true}
      showTime={true}
      category="work"
      showcategory={true}
      />
      <DescriptionItem
      title="Review "
      time="1hour ago"
      category="work"
      showcategory={true}
      completed={true}
      showTime={true}
      />
        <DescriptionItem
      title="Review work"
      time="10:00Am"
      category="work"
      showcategory={true}
      completed={true}
      showTime={true}
      />
      </div>
    {/* end of Discription section*/}

    </div>
    
          {/*navbar section*/}
          <Navbar/>
          </>
  );
}



// export default function Dashboard() {
//   return <h1> hello world</h1>
// }