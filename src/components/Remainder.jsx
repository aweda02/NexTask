import { useState } from "react";
import "../App.css";

const REMINDER_OPTIONS = [
 { label: "None", value: "none" },
 { label: "On time (9:00 AM)", value: "on-time" },
 { label: "1 hour before", value: "1h" },
 { label: "1 day before", value: "1d" },
 { label: "Custom date & time", value: "custom", withIcon: true },
];

export default function Reminder({
 defaultValue = "none",
 onChange = () => {},
}) {
 const [reminder, setReminder] = useState(defaultValue);

 const handleSelect = (value) => {
  setReminder(value);
  onChange(value);
 };

 return (
  <section className="option-section">
   <h2 className="option-heading">Reminder</h2>
   <div className="option-list">
    {REMINDER_OPTIONS.map((opt) => {
     const isSelected = reminder === opt.value;
     return (
      <button
       key={opt.value}
       type="button"
       onClick={() => handleSelect(opt.value)}
       aria-pressed={isSelected}
       className={`option-row-selector${isSelected ? " option-row--selected" : ""}`}
      >
       <span className="option-content">
        <span className={`radio${isSelected ? " radio--selected" : ""}`}>
         {isSelected && <span className="radio-dot" />}
        </span>
        <span className="option-label">{opt.label}</span>
       </span>
       {opt.withIcon && (
        <svg
         className="clock-icon"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         strokeWidth="2"
        >
         <circle cx="12" cy="12" r="9" />
         <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
        </svg>
       )}
      </button>
     );
    })}
   </div>
  </section>
 );
}
