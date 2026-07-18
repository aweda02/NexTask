import React, { useState, useEffect } from "react";
import { FaBell, FaUser } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { PiSlidersBold } from "react-icons/pi";
import { IoIosSearch } from "react-icons/io";

    var styles = {
    header:{
    display: "flex",
    width:'100%',
    alignItems: "center",
    height: "70px",
    position:"relative",
    justifyContent: "flex-end",
    userSelect: "none",
  },
   toggleCont:{
     position:"absolute",
     left:"0",
    display: "flex",
    width:"15%",
    justifyContent: "flex-start",
    alignItems: "center",
    height: "100%",
    paddingLeft:"5px",
  },
   toggleBtn:{
    width:'25px',
    height:'25px',
    borderRadius: '50%',
  },
  headerArticle:{
    width:"57%",
    display: "flex",
    flexDirection:'column',
    justifyContent: "center",
    gap:'5px',
    alignItems: "center",
    height: "100%",
  },
    articleH1:{
    fontSize:'25px',
    color:'rgba(70, 10, 120, 0.85)',
  },
   articleP:{
    fontSize:'14px',
    textAlign:"center",
    color:'rgba(0, 0, 0, 0.6)',
  },
  headerIcon:{
    display: "flex",
    width:"25%",
    justifyContent:"flex-end",
    gap:'15px',
    alignItems: "center",
    height: "100%",
  },
   icons:{
    width:'20px',
    height:'20px',
    color:'rgba(0,0,0,0.6)',
    borderRadius: '50%',
  },
  user:{
    width:'40px',
    height:'40px',
    color:'white',
    borderRadius: '50%',
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize:"20px",
    fontWeight:"500",
    backgroundColor:'rgba(70, 10, 120, 0.85)',
  },
  searchCont:{
    display:"block",
    width:"100%",
    height:"60px",
    marginTop:"10px",
    padding:"5px 0px",
    display:'grid',
    placeItems:"center",
    position:"relative"
  },
  search:{
    width:"100%",
    padding:" 0px 10px",
    height:"100%",
    borderRadius:"8px",
    outline:"none",
    backgroundColor:"white",
    color:"rgba(0, 0, 0, 0.6)",
    border:"1px solid rgba(119, 119, 119, 0.3)",
  },
  slider:{
    position:"absolute",
    top:"30%",
    color:"rgba(0, 0, 0, 0.7)",
    right:"5px",
    fontSize:"25px",
    fontWeight:"400",
  },
  
  
  }

function Header() {
  function getCurrentDate() {
    const now = new Date();

    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ];

    const day = days[now.getDay()];
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const seconds = now.getSeconds().toString().padStart(2, "0");
    const year = now.getFullYear();
    return `${day} ${hours}:${minutes}:${seconds}, ${year} `;
  }
  const [time, setTime] = useState(getCurrentDate());

  useEffect(() => {

    const interval = setInterval(() => {
      setTime(getCurrentDate());
    }, 1000);

    return () => clearInterval(interval);

  }, []);
  
  var userName = "Aweda Abdullahi"
  
  return <><header style={styles.header}>
    <div style={styles.toggleCont}>
    <GiHamburgerMenu style={styles.toggleBtn}/>
    </div>
  
    <div style={styles.headerArticle}>
       <h2 style={styles.articleH1}>To-do List</h2>
       <p style={styles.articleP}>{time}</p>
    </div>
    
    <div style={styles.headerIcon}>
    <FaBell style={styles.icons} />
    <span title={userName} style={styles.user}>{userName.slice(0,1)}</span>
    </div>
  </header>
   <div style={styles.searchCont}>
    <input style={styles.search} type="search" placeholder = {` 🔍  search task or list here...`} />
    <PiSlidersBold style={styles.slider}/> 
    </div>
  </>
}

export default Header;