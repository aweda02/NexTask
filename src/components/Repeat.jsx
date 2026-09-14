import { useState } from "react";
import "../App.css";

const REPEAT_OPTIONS = ["Never", "Daily", "Weekly", "Monthly", "Custom..."];

export default function Repeat({
 defaultValue = "Never",
 onChange = () => {},
}) {
 const [repeat, setRepeat] = useState(defaultValue);

 const handleSelect = (value) => {
  setRepeat(value);
  onChange(value);
 };

 return (
  <section className="option-section">
   <h2 className="option-heading">Repeat</h2>
   <div className="option-list">
    {REPEAT_OPTIONS.map((label) => {
     const isSelected = repeat === label;
     return (
      <button
       key={label}
       type="button"
       onClick={() => handleSelect(label)}
       aria-pressed={isSelected}
       className={`option-row-selector${isSelected ? " option-row--selected" : ""}`}
      >
       <span className="option-content">
        <span className={`radio${isSelected ? " radio--selected" : ""}`}>
         {isSelected && <span className="radio-dot" />}
        </span>
        <span className="option-label">{label}</span>
       </span>
      </button>
     );
    })}
   </div>
  </section>
 );
}
