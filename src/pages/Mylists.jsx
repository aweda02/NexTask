import { Link } from "react-router-dom";
import Navbar from '../components/Navbar.jsx'
import { HiDotsHorizontal } from "react-icons/hi";
import { FaArrowLeftLong , FaPlus} from "react-icons/fa6";
import TaskCard from '../components/TaskCard.jsx'
import { FaShoppingCart, FaRegUser, FaRegFolder } from "react-icons/fa";
import { getData } from "../data/storage";
import '../App.css';
function Mylists(){
  const Data = getData();
  var checkList = Data.length
  
  return <>
    <section className="myl-cont">
         {/* myl-header section*/}
          <header className="myl-header">
           <div className="myl-header-icon"><Link className="myl-header-link" to="/"><FaArrowLeftLong/>
           </Link>
           </div>
           <h2>My Lists</h2>
           <div className="myl-header-icon"><HiDotsHorizontal/>
           </div>
          </header>
          
        {/* myl-search section*/}
           <div className="myl-search-cont">
             <input className="myl-search" type="search" placeholder = 
            {` 🔍  search here...`} />
           </div>
           
            {/* myl-list section*/}
             <div className="myl-list-cont">
             {checkList > 0 ? <TaskCard
             limitedListcard={false}
             /> :<p className="myl-empty">No list Found... create new list </p>}
             </div>
             
            {/* myl-create list btn */}
            <Link className="myl-header-link" to="/addtask/list">
             <button className="myl-create-btn">
             <FaPlus/>
             Create new list
             </button>
             </Link>
        </section>
                       {/* navbar*/}
             <Navbar/>
             </>
}
export default Mylists;