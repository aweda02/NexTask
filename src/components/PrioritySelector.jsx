import React, { useState } from "react";
import { FiInfo, FiCheck } from "react-icons/fi";
import "../App.css";

const PRIORITIES = [
 {
  id: "low",
  label: "Low",
  colorClass: "dot-low",
  description: "Nice to have — no urgency, tackle when there's time.",
 },
 {
  id: "medium",
  label: "Medium",
  colorClass: "dot-medium",
  description: "A balanced level for regular tasks.",
 },
 {
  id: "high",
  label: "High",
  colorClass: "dot-high",
  description: "Time-sensitive — should be handled soon.",
 },
 {
  id: "critical",
  label: "Critical",
  colorClass: "dot-critical",
  description: "Urgent — blocks other work until resolved.",
 },
];

export default function PrioritySelector({
 defaultValue = "medium",
 onChange,
}) {
 const [selected, setSelected] = useState(defaultValue);

 const handleSelect = (priority) => {
  setSelected(priority.id);

  // ---- Click data payload ----
  // This is the object sent out whenever a priority is clicked.
  const clickData = {
   id: priority.id,
   label: priority.label,
   timestamp: new Date().toISOString(),
  };

  // ---- Passing the data (incl. the timestamp/date) to the parent ----
  // The parent just needs to pass an `onChange` prop when using this component:
  //
  //   <PrioritySelector
  //     onChange={(data) => {
  //       console.log(data.id);        // "high"
  //       console.log(data.label);     // "High"
  //       console.log(data.timestamp); // "2026-08-25T18:42:10.123Z"
  //     }}
  //   />
  //
  // Calling onChange here is what actually sends clickData up to whatever
  // parent component rendered <PrioritySelector />.
  if (onChange) {
   onChange(clickData);
  }

  // ---- Optional: global listener alternative ----
  // If some other, non-React part of the page needs the click data
  // (e.g. an analytics script), it can listen for this custom event
  // instead of being passed a prop:
  //
  //   window.addEventListener("priority-selected", (e) => {
  //     console.log(e.detail); // same clickData object, including timestamp
  //   });
  window.dispatchEvent(
   new CustomEvent("priority-selected", { detail: clickData }),
  );
 };

 const active = PRIORITIES.find((p) => p.id === selected);

 return (
  <div className="priority-selector">
   <div className="priority-options">
    {PRIORITIES.map((priority) => {
     const isActive = priority.id === selected;
     return (
      <button
       key={priority.id}
       type="button"
       onClick={() => handleSelect(priority)}
       aria-pressed={isActive}
       className={`priority-btn${isActive ? " priority-btn--active" : ""}`}
      >
       <span className={`priority-dot ${priority.colorClass}`} />
       <span className="priority-label">{priority.label}</span>
       {isActive && (
        <span className="priority-check">
         <FiCheck />
        </span>
       )}
      </button>
     );
    })}
   </div>

   {active && (
    <div className="priority-info">
     <FiInfo className="priority-info-icon" />
     <p className="priority-info-text">
      <span className="priority-info-title">{active.label} priority</span>
      {" — "}
      {active.description}
     </p>
    </div>
   )}
  </div>
 );
}
