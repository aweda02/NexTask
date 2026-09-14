import { FiChevronRight } from "react-icons/fi";

function OptionRow({
 icon,
 right,
 title,
 value,
 dot,
 layout,
 color,
 click,
 setActivePopup,
 popupId,
}) {
 return (
  <>
   {layout === "add" && (
    <div
     onClick={() => click && setActivePopup(popupId)}
     className="option-row"
    >
     <div className="option-left">
      <span
       style={{
        color: color,
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9))`,
        backgroundColor: color,
        padding: "7px",
        borderRadius: "5px",
        fontSize: "18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
       }}
      >
       {icon}
      </span>
      <span>{title}</span>
     </div>

     <div
      style={{
       color: color,
       backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9))`,
       backgroundColor: color,
      }}
      className="option-right"
     >
      {dot && (
       <span
        style={{
         backgroundColor:
          value === "Medium"
           ? "lightgreen"
           : value === "High"
             ? "red"
             : "purple",
        }}
        className="dot"
       ></span>
      )}
      <span>
       {icon}
       {" "}
       {value}
      </span>
      {right && (
       <FiChevronRight
        size={24}
        style={{
         color: "gray",
         padding:"5px",
        }}
       />
      )}
     </div>
    </div>
   )}

   {layout === "detail" && (
    <div className="dt-option-row">
     <div className="dt-option-left">
      {icon}
      <span>{title}</span>
     </div>

     <div className="dt-option-right">
      {dot && (
       <span
        style={{
         backgroundColor:
          value === "Medium"
           ? "lightgreen"
           : value === "High"
             ? "red"
             : "purple",
        }}
        className="dot"
       ></span>
      )}
      <span>{value}</span>
     </div>
    </div>
   )}
  </>
 );
}
export default OptionRow;
