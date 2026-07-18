import "../App.css"
import { Link } from "react-router-dom";
import { FaRegClock } from "react-icons/fa6";
import { GrHomeRounded } from "react-icons/gr";
import { FaRegCalendar } from "react-icons/fa";
import { BsStars } from "react-icons/bs";
import { HiDotsHorizontal } from "react-icons/hi";
function Navbar(){
  return <div className="nav-bar-cont">
  
         <div className="nav-item">
         <Link to="/" className="link active-nav"> 
        <span className="nav-icon">
       <GrHomeRounded />
        </span>
        <p>Dashboard</p>
             </Link>
        </div>

        
          <div className="nav-item">
      <Link to="/today" className="link" > 
        <span className="nav-icon">
        <FaRegCalendar />
        </span>
        <p>Today</p>
         </Link>
        </div>
       
        
         <div className=" ai-nav-item">  
        <span className="ai-nav-icon">
        <BsStars />
        </span>
        </div>
        

          <div className="nav-item">
    <Link to="/upcoming"className="link" > 
        <span className="nav-icon">
        <FaRegClock/>
        </span>
        <p>Upcomming</p>
        </Link>
        </div>
    
        
         <div className="nav-item">
         <Link to="/more" className="link">
        <span className="nav-icon">
        <HiDotsHorizontal />
        </span>
        <p>More</p>
        </Link>
        </div>
    
      
        
      </div>
}
export default Navbar;