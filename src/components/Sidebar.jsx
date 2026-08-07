import React, { useState } from "react";
import {useSidebarContext} from '../context/SidebarContext.jsx'
import { FaRegClock, FaPlus} from "react-icons/fa6";
import { GrHomeRounded } from "react-icons/gr";
import { FaRegCalendar } from "react-icons/fa";
import { BsStars,BsFillLightningFill } from "react-icons/bs";
import  {FiTrash2,FiX} from "react-icons/fi";
import { Link } from "react-router-dom";


import "../App.css";

 export default function Sidebar(){

   const links = [
    {
      id:1,
      name:'Dashboard',
      icon:<GrHomeRounded size={18}/>,
      action:'/'
    },
    {
      id:2,
      name:'Upcoming',
      icon:<FaRegClock size={18}/>,
      action:'/upcoming'
    },
    {
      id:3,
      name:'more',
      icon:<BsStars size={18}/>,
      action:'/more'
    },
    {
      id:4,
      name:'Today',
      icon:<FaRegCalendar size={18}/>,
      action:'/today'
    },
    {
      id:5,
      name:'Trash',
      icon:<FiTrash2 size={18}/> ,
      action:'/'
    }
  ]
  const [activeLink,setactiveLink] = useState(1)
  // var mobileStyle = window.innerWidth <= 776;
    const {isOpen,closeSideBar} = useSidebarContext()

    return <section className={`sidebar-cont ${isOpen ? 'show-side-bar' :''}`}>

          {/* sidebar header */}
           <div className='sidebar-header'>
            <FiX className='sidebar-close' onClick={()=>closeSideBar()}/>
             <div>
               <div className='sidebar-logo-cont'><BsFillLightningFill className='sidebar-logo'/></div>
               <h4>Nex Task</h4>
             </div>
            <button><FaPlus/> create new</button>
           </div>

           {/* sidebar link section*/}
           <ul className='sidebar-link-cont'>
            {links.map(({id,name,icon,action})=>{
           return <Link key={id} style={{textDecoration:'none'}} to={action}><li onClick={()=> setactiveLink(id)} key={id} className={activeLink == id ? 'active-sb-link':''}> {icon} {name}</li></Link>
            })}
            {/* <li className=' active-sb-link'> <GrHomeRounded size={18}/> Dashboard</li>
            <li> <FaRegClock size={18}/> Upcoming</li>
            <li> <BsStars size={18}/> Important</li>
            <li> <FaRegCalendar size={18}/> Today</li>
            <li> <FiTrash2 size={18}/> Trash</li> */}
           </ul>

          {/* sidebar list items section */}
           <ul className='sidebar-items-cont'>
            <p className='sidebar-items-header'>My Lists</p>
            <li> <span className='sidebar-items-cube'></span><p>All Task</p> <span className='sidebar-items-count'>23</span></li>
            <li> <span className='sidebar-items-cube'></span><p>Personal</p> <span className='sidebar-items-count'>3</span></li>
            <li> <span className='sidebar-items-cube'></span><p>Work</p> <span className='sidebar-items-count'>12</span></li>
            <li> <span className='sidebar-items-cube'></span><p>School</p> <span className='sidebar-items-count'>9</span></li>
           </ul>

           {/* sidebar pro section */}
            <div className='sidebar-pro-cont'>
             <h4>Upgrade to pro</h4>
             <p>Enjoy the advantageof pro just <br/> enjoy all the way out of </p>
             <h4>Upgrade now -</h4>
            </div>

          </section>
}