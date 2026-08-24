import { FiChevronRight, FiX } from "react-icons/fi";
import { useState } from "react";

function OptionRow({
 icon,
 right,
 title,
 value,
 dot,
 layout,
 color,
 click,
 choice,
}) {
 const [popUp, setPopup] = useState(false);

 function handleClick() {
  setPopup(!popUp);
 }

 return (
  <>
   {layout === "add" && (
    <div onClick={click ? handleClick : null} className="option-row">
     <div className="option-left">
      {icon}
      <span>{title}</span>
     </div>

     <div className="option-right">
      {dot && <span className="dot"></span>}
      <span>{value}</span>
      {right && <FiChevronRight />}
     </div>
     {popUp && (
      <div
       onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
       }}
       className="option-row-popup"
      >
       <span onClick={() => setPopup(false)} className="row-popup-header">
        <FiX />
       </span>
       {choice}{" "}
      </div>
     )}
    </div>
   )}

   {layout === "detail" && (
    <div className="dt-option-row">
     <div className="dt-option-left">
      {icon}
      <span>{title}</span>
     </div>

     <div className="dt-option-right">
      {dot && <span style={{ backgroundColor: color }} className="dot"></span>}
      <span>{value}</span>
      {right && <FiChevronRight />}
     </div>
    </div>
   )}
  </>
 );
}
export default OptionRow;
