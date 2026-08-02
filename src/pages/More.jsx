import Navbar from "../components/Navbar.jsx"
import Sidebar from '../components/Sidebar.jsx';
import { IoMdNotificationsOutline } from "react-icons/io";
import { GiImperialCrown } from "react-icons/gi";
import { MdOutlineBackup } from "react-icons/md";
import { LuImport } from "react-icons/lu";
import { IoHelpCircleOutline } from "react-icons/io5";
import { IoMdInformationCircleOutline } from "react-icons/io";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { IoFlashOutline } from "react-icons/io5";
import { IoSettingsOutline } from "react-icons/io5";

function MenuItem({name,icon}) {
  return <>
          {/*single menu item*/}
          
           <div className="mr-item">
           <div className="mr-icon">
           {icon}
           </div>
            <p>{name}</p>
            <div className="mr-icon">
             <MdOutlineKeyboardArrowRight />
            </div>
           </div>
           
           
        </>
}

function More(){
  
  return <div className='gn_wrapper'>
        <Sidebar/> 
         <section className="more-page-cont">
          <div className="mr-page-header">
           <div className="mr-userpic-cont">
            <h1 className="mr-userpic">
            A</h1>
           </div>
           
           <div className="mr-user-article">
            <h2>Aweda Abdullahi</h2>
            <p>abcdefghi@gmail.com</p>
           </div>
          </div>
          
          {/*pro section*/}
          <div className="mr-page-pro-cont">
          <div className="mr-pro-icon">
         <GiImperialCrown />
          </div>
          <div className="mr-pro-article">
           <h2>Upgrade to Pro</h2>
           <p>Unlock more feature and</p>
           <p>boost your productivity</p>
          </div>
          <div className="mr-pro-icon2">
         <MdOutlineKeyboardArrowRight />
          </div>
          </div>
          
          {/* menu section*/}
          <div className="mr-page-menu">
          <p>menu</p>
          
          <div className="mr-item-cont">
           {/*single menu item*/}
           <MenuItem
           name="setting"
           icon={<IoSettingsOutline/>}
           />
           {/*single menu item*/}
           <MenuItem
           name="Apperance"
           icon={<IoFlashOutline />}
           />
           {/*single menu item*/}
           <MenuItem
           name="Notification"
           icon={<IoMdNotificationsOutline />}
           />
           {/*single menu item*/}
           <MenuItem
           name="Backup & Sync"
           icon={<MdOutlineBackup />}
           />
           {/*single menu item*/}
           <MenuItem
           name="Export"
           icon={<LuImport />}
           />
           {/*single menu item*/}
           <MenuItem
           name="Help & Support"
           icon={<IoHelpCircleOutline />}
           />
           {/*single menu item*/}
           <MenuItem
           name="About"
           icon={<IoMdInformationCircleOutline />}
           />
           </div>
           
          </div>
         </section>
         <Navbar/>
          </div>
}
export default More;