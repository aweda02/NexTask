import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import { HiDotsHorizontal } from "react-icons/hi";
import { FaArrowLeftLong, FaPlus } from "react-icons/fa6";
import TaskCard from "../components/TaskCard.jsx";
import { useSearchContext } from "../context/SearchContext.jsx";
import { FaShoppingCart, FaRegUser, FaRegFolder } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import { getData } from "../data/storage";
import "../App.css";

function Mylists() {
 const Data = getData();
 var checkList = Data.length;
 const [searchFix, setsearchFix] = useState("");
 const { setSearching, searching } = useSearchContext();

const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.target.blur();
    }
  };
 

 useEffect(() => {
  return () => {
   setSearching("");
  };
 }, []);

 return (
  <div className="gn_wrapper">
   <Sidebar />
   <section className="myl-cont">
    {/* myl-header section*/}
    <header className="myl-header">
     <div className="myl-header-icon">
      <Link className="myl-header-link" to="/">
       <FaArrowLeftLong />
      </Link>
     </div>
     <h2>My Lists</h2>
     <div className="myl-lp-search-cont">
      <input
       className="myl-lp-search"
       type="search"
       placeholder={` 🔍  search here...`}
       value={searchFix}
       onChange={(e) => {
        setsearchFix(e.target.value);
        setSearching(e.target.value);
       }}
      />
      {searchFix && (
       <FiX
        onClick={() => setsearchFix("")}
        style={{
         position: "absolute",
         top: "15%",
         color: "black",
         cursor: "pointer",
         right: "5px",
         fontSize: "25px",
         fontWeight: "400",
         zIndex: "9",
        }}
       />
      )}
     </div>
     <div className="myl-header-icon">
      <HiDotsHorizontal />
     </div>
    </header>

    {/* myl-search section*/}
    <div className="myl-search-cont">
     <input
      className="myl-search"
      type="search"
      placeholder={` 🔍  search here...`}
      value={searchFix}
      onKeyDown={handleKeyDown}
      onChange={(e) => {
       setsearchFix(e.target.value);
       setSearching(e.target.value);
      }}
     />
     {searchFix && (
      <FiX
       onClick={() => {
        setsearchFix("");
        setSearching("");
       }}
       style={{
        position: "absolute",
        top: "25%",
        color: "black",
        opacity: "0.6",
        cursor: "pointer",
        right: "5px",
        fontSize: "25px",
        fontWeight: "400",
        zIndex: "9",
       }}
      />
     )}
    </div>

    {/* myl-list section*/}
    <div className="myl-list-cont">
     {checkList > 0 ? (
      <TaskCard limitedListcard={false}       showSearchCount={true}
       />
     ) : (
      <p className="search-count">No list Found... create new list </p>
     )}
    </div>

    {/* myl-create list btn */}
    <Link className="myl-header-link" to="/addtask/list">
     <button className="myl-create-btn">
      <FaPlus />
      Create new list
     </button>
    </Link>
   </section>
   {/* navbar*/}
   <Navbar />
  </div>
 );
}
export default Mylists;

