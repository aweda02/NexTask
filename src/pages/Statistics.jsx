import { useParams } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Sidebar from '../components/Sidebar.jsx'
import Navbar from '../components/Navbar.jsx'
const data = [
  { range: "Today", count: 5 },
  { range: "Tomorrow", count: 6 },
  { range: "This week", count: 8 },
  { range: "Later", count: 10 },
];
import { Link } from "react-router-dom";
import { HiDotsHorizontal } from "react-icons/hi";
import { FaArrowLeftLong } from "react-icons/fa6";
// import { getData } from "../data/storage";
import {useTaskContext} from '../context/TaskContext.jsx'



function Statistics() {
  // const Data = getData();
  const {Data} = useTaskContext();
const { id } = useParams();
  const listItem = Data.find((item) => item.id === Number(id));
if (!listItem) {
  return <h2>Task not found</h2>;
}
const { title, count, color, icon,tasks} = listItem;
var countTasks = tasks.length
var CompletedTasks = tasks.filter((item) => item.completed === true);
var unCompletedTask = tasks.filter((item) => item.completed === false);
var countUncompletedTask = unCompletedTask.length;
var countCompletedTasks = CompletedTasks.length;
  var calParcentage = countTasks > 0 ? Math.round((countCompletedTasks / countTasks) * 100) : 0;
  
  return  <div className='gn_wrapper'>
      <Sidebar/> 
      <section className="ldt-cont">
         {/* ldt-header section*/}
    <header className="ldt-header sta-header">
    <div className="ldt-header-icon">
    <Link className="ldt-header-link"
    to={`/ListDetails/${listItem.id}`}><FaArrowLeftLong/>
    </Link>
     </div>
       <h2 style={{color:color}} >{title}</h2>
      <div className="ldt-header-icon">
      <HiDotsHorizontal/>
       </div>
       </header>

                     {/*ldt nav-bar*/}
              <div className="ldt-nav-cont sta-nav-cont">
                <Link style={{
                  borderBottomLeftRadius: "3px",
                  borderBottomRightRadius: "0px"
                }} className="ltd-nav-link" to={`/ListDetails/${listItem.id}`} >
                <div  className="ldt-nav-item"><h2 >Task({countTasks})</h2></div>
                 </Link>
                  <Link  style={{color:color,
                  borderColor:color,
                }} className="ltd-nav-link" to={`/Statistics/${listItem.id}`} >
                <div className="ldt-nav-item"><h2>Statistics</h2></div>
                </Link>
              </div>
              
              
          
       <div className="overview-cont">
       <h2>Overview</h2>
       
       {/* circular-progression*/}
       <div className="progress-circle"
       style={{
        background: `conic-gradient(
         ${color} ${calParcentage * 3.6}deg,
          #e0e0e0 ${calParcentage * 3.6}deg
        )`,
        }}
        >
      <span>{calParcentage}%<br/> Completed</span>
      </div>
      {/*end of circular-progression*/}
      
       {/* Overview section*/}
      <div className="overview-article">
       <div className="ov-article-item">
        <div></div>
        <p>completed</p>
        <p>{countCompletedTasks}</p>
       </div>
       <div className=" ov-article-item">
        <div className="ov-arbox2"></div>
        <p>Pending</p>
        <p>{countUncompletedTask}</p>
       </div>
       <div className="ov-article-item">
        <div className="ov-arbox3"></div>
        <p>Overdue</p>
        <p>0</p>
       </div>
      </div>
      </div>
       {/*end of Overview section*/}
       
      {/* BarChart section*/}
  <div className='sta-chart-cont'>
  <h2
    style={{
      fontSize:"18px",
      fontWeight:"700",
      color: "black",
      margin: 0,
    }}
  >
    Due Distribution
  </h2>
  <ResponsiveContainer className='sta-chart' width="100%" height="100%">
    <BarChart  data={data} barCategoryGap="15%">
      <XAxis dataKey="range" tick={{ fontSize: 10 }}/>
      <YAxis width={20} tickMargin={5} />
      <Tooltip />
      <Bar 
        dataKey="count"
        barSize={40}
        barCategoryGap='10%'
        fill={color}
        radius={[6, 6, 0, 0]}
      />
    </BarChart>
  </ResponsiveContainer>
</div>
          {/*end of  BarChart section*/}
          
            {/* priority section*/}
            <div className="priority-cont">
              <h2 
              style={{
              fontSize:"18px",
              fontWeight:"700",
              color: "black",
              paddingBottom: "15px",
              margin: 0,
              }}
              > Priority</h2>
              <div className="priority-content">
               <div className="priority-item">
               <p>High</p>
               <div>
               <div className="high"></div>
               </div>
               <p>2</p>
               </div>
               <div className="priority-item">
                  <p>Medium</p>
               <div>
               <div className="medium"></div>
               </div>
               <p>8</p>
               </div>
               <div className="priority-item">
                  <p>Low</p>
               <div>
               <div className="low"></div>
               </div>
               <p>5</p>
               </div>
              </div>
            </div>
            
           {/*end of priority section*/}
           </section>
           {/* Navbar*/}
           <Navbar/>
           </div>
}


export default Statistics;