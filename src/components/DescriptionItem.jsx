import CheckBox from "./CheckBox.jsx"
import { NavLink } from "react-router-dom";
import { FaStar } from "react-icons/fa"
import { FaRegStar } from "react-icons/fa6";
import React, { useState} from "react";
import '../App.css';
function DescriptionItem({
  title,
  color,
  id,
  subid,
  date,
  time,
  completed,
  important,
  showTime,
  category,
  showcategory,
  showDate,
  layout = "dashboard"
}) {
  
  var [useImportant, setuseImportant] = useState(important)
  
  function toggleImportant(){
setuseImportant(!useImportant)
  }
return (
  <>
  
    {layout === "dashboard" &&
    (  <div className="dh-discription-item">
      <CheckBox  checked={completed} />
      <div>
       <div>
        <h4>{title.length > 20 ? title.slice(0,20) + " " + "...":title}</h4>
               { showcategory && <span>{category}</span>}
        </div>
        {showTime && <p>{time}</p>}
      </div>

      {important && <span className="star-icon"><FaStar className="star" /></span>}
       </div>
      ) 
    }
      
      
       {layout === "description" &&
    (  <div className="dh-discription-item">
      <CheckBox  checked={completed} />
      <div>
       <div>
        <h4>{title}</h4>
               { showcategory && <span>{category}</span>}
        </div>
        {showTime && <p>{time}</p>}
      </div>

      {important && <span className="star-icon"><FaStar className="star" /></span>}
       </div>
      ) 
    }
    
    
   {layout === "descriptionHeader" &&
    (  <div className="dh-discription-item descriptionHeader">
      <CheckBox  checked={completed} />
      <div>
       <div>
        <h4>{title}</h4>
        { showcategory && <span style={{backgroundColor:color}}>{category}</span>}
        </div>
        {showTime && <p>{time}</p>}
      </div>

      {important && <span className="star-icon"><FaStar className="star" /></span>}
       </div>
      ) 
    }
    
      
      
      {layout === "details" &&
      (
    <div className="dt-discription-item">
      <CheckBox  checked={completed} />
       <NavLink className=" dt-description-link descriptionn-link" to={`/taskdetails/${id}/${subid}`} >
       <div className=" dt-description-link descriptionn-link" >
        <h1>{title}</h1>
        {showDate && <p>{date}</p>}
        </div>
        </NavLink>
        <div onClick={toggleImportant}>
      {useImportant ? <span className="dt-star-icon"><FaStar className="dt-star" /></span> :<span className="dt-star-icon2"><FaRegStar className="dt-star" /></span>}
      </div>
       </div>
      ) 
    }
    
    
    </>
    
  )
}

  


export default DescriptionItem;