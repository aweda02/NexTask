// import { useState } from "react";

// const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// const styles = {
//  calendar: {
//   width: "100%",
//   borderRadius: "12px",
//   boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
//   height: "auto",
//   clear: "both",
//  },

//  calendarHeader: {
//   display: "flex",
//   justifyContent: "space-between",
//   alignItems: "center",
//  },

//  calendarDays: {
//   display: "grid",
//   gridTemplateColumns: "repeat(7, 1fr)",
//   gap: "8px",
//  },

//  calendarWeekdays: {
//   display: "grid",
//   gridTemplateColumns: "repeat(7, 1fr)",
//   gap: "8px",
//   margin: "20px 0 10px",
//   textAlign: "center",
//   opacity: "0.6",
//  },

//  button: {
//   aspectRatio: "1",
//   border: "none",
//   borderRadius: "50%",
//   cursor: "pointer",
//   backgroundColor: "#7c3aed",
//   opacity: "0.4",
//  },
// };

// export default function SelectCalendar({ onSelectDate }) {
//  const [currentDate, setCurrentDate] = useState(new Date());
//  const [active, setActive] = useState(null);

//  const year = currentDate.getFullYear();
//  const month = currentDate.getMonth();

//  const firstDay = new Date(year, month, 1).getDay();

//  const daysInMonth = new Date(year, month + 1, 0).getDate();

//  const monthName = currentDate.toLocaleString("default", {
//   month: "long",
//  });

//  const calendarDays = [];

//  // Empty spaces before the first day
//  // for (let i = 0; i < firstDay; i++) {
//  //  calendarDays.push(<div key={`empty-${i}`} />);
//  // }

//  // Actual days
//  for (let day = 1; day <= daysInMonth; day++) {
//   calendarDays.push(
//    <button
//     style={{ ...styles.button, opacity: active === day ? 1 : 0.5 }}
//     key={day}
//     onClick={() => {
//      setActive(day);
//      const selectedDate = new Date(year, month, day).getTime();

//      onSelectDate(selectedDate);
//     }}
//    >
//     {day}
//    </button>,
//   );
//  }

//  const previousMonth = () => {
//   setCurrentDate(new Date(year, month - 1, 1));
//  };

//  const nextMonth = () => {
//   setCurrentDate(new Date(year, month + 1, 1));
//  };

//  return (
//   <div style={styles.calendar} className="calendar">
//    <div style={styles.calendarHeader} className="calendar-header">
//     <button
//      style={{
//       color: "#7c3aed",
//       backgroundColor: "transparent",
//       border: "none",
//       padding: "2px 1px",
//       fontSize: "25px",
//      }}
//      onClick={previousMonth}
//     >
//      ←
//     </button>

//     <h3>
//      {monthName} {year}
//     </h3>

//     <button
//      style={{
//       color: "#7c3aed",
//       border: "none",
//       backgroundColor: "transparent",
//       padding: "2px 1px",
//       fontSize: "25px",
//      }}
//      onClick={nextMonth}
//     >
//      →
//     </button>
//    </div>

//    <div style={styles.calendarWeekdays} className="calendar-weekdays">
//     {days.map((day) => (
//      <div key={day}>{day}</div>
//     ))}
//    </div>

//    <div style={styles.calendarDays} className="calendar-days">
//     {calendarDays}
//    </div>
//   </div>
//  );
// }

import { useState, useEffect } from "react";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const PURPLE = "#7c5cfc";
const PURPLE_SOFT = "#efeafe";

const styles = {
 outer: {
  width: "100%",
  maxWidth: "100%",
  boxSizing: "border-box",
  padding: "0 4px",
 },

 wrapper: {
  display: "flex",
  gap: "12px",
  fontFamily:
   "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  alignItems: "stretch",
  width: "100%",
  maxWidth: "100%",
  boxSizing: "border-box",
 },

 wrapperStacked: {
  flexDirection: "column",
 },

 calendar: {
  flex: "1 1 0%",
  minWidth: 0,
  width: "100%",
  background: "#ffffff",
  borderRadius: "18px",
  boxShadow: "0 10px 30px rgba(20, 10, 60, 0.06)",
  padding: "16px",
  boxSizing: "border-box",
 },

 calendarHeader: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "4px",
 },

 navButton: {
  color: PURPLE,
  backgroundColor: "transparent",
  border: "none",
  cursor: "pointer",
  padding: "4px",
  fontSize: "18px",
  lineHeight: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
 },

 monthTitle: {
  margin: 0,
  fontSize: "clamp(13px, 4vw, 15px)",
  fontWeight: 700,
  color: "#1f1147",
  letterSpacing: "0.2px",
  whiteSpace: "nowrap",
 },

 calendarWeekdays: {
  display: "grid",
  gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
  margin: "16px 0 6px",
  textAlign: "center",
 },

 weekday: {
  fontSize: "clamp(10px, 3vw, 13px)",
  fontWeight: 600,
  color: "#a8a0c0",
 },

 calendarDays: {
  display: "grid",
  gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
  rowGap: "4px",
 },

 dayCell: {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "3px 0",
  minWidth: 0,
 },

 dayButton: {
  width: "100%",
  maxWidth: "38px",
  aspectRatio: "1",
  border: "none",
  borderRadius: "50%",
  cursor: "pointer",
  backgroundColor: "transparent",
  fontSize: "clamp(11px, 3.4vw, 14px)",
  fontWeight: 500,
  color: "#2b1f4d",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
 },

 dayButtonMuted: {
  color: "#c9c3dc",
 },

 dayButtonActive: {
  backgroundColor: PURPLE,
  color: "#ffffff",
  fontWeight: 600,
 },

 sidePanel: {
  flex: "0 0 190px",
  background: PURPLE_SOFT,
  borderRadius: "18px",
  padding: "18px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  gap: "12px",
  boxSizing: "border-box",
  minWidth: 0,
 },

 sidePanelStacked: {
  flex: "1 1 auto",
  width: "100%",
  flexDirection: "row",
  justifyContent: "space-between",
  textAlign: "left",
  padding: "14px 16px",
  gap: "10px",
 },

 sidePanelStackedText: {
  flex: "1 1 auto",
  minWidth: 0,
 },

 iconCircle: {
  width: "46px",
  height: "46px",
  borderRadius: "14px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
 },

 selectedLabel: {
  fontSize: "15px",
  fontWeight: 700,
  color: "#1f1147",
 },

 clearButton: {
  border: "none",
  borderRadius: "10px",
  backgroundColor: "#e3d9fd",
  color: PURPLE,
  fontWeight: 700,
  fontSize: "13px",
  padding: "10px 14px",
  cursor: "pointer",
  width: "100%",
  whiteSpace: "nowrap",
 },

 clearButtonStacked: {
  width: "auto",
  flex: "0 0 auto",
 },
};

function CalendarIcon() {
 return (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
   <rect
    x="3"
    y="4"
    width="18"
    height="17"
    rx="4"
    stroke={PURPLE}
    strokeWidth="1.8"
   />
   <path d="M3 9h18" stroke={PURPLE} strokeWidth="1.8" strokeLinecap="round" />
   <path
    d="M8 2v4M16 2v4"
    stroke={PURPLE}
    strokeWidth="1.8"
    strokeLinecap="round"
   />
   <circle cx="8.5" cy="14" r="1.3" fill={PURPLE} />
   <circle cx="15.5" cy="14" r="1.3" fill={PURPLE} />
  </svg>
 );
}

function useIsNarrow(breakpoint = 420) {
 const [isNarrow, setIsNarrow] = useState(
  typeof window !== "undefined" ? window.innerWidth < breakpoint : false,
 );

 useEffect(() => {
  const handleResize = () => setIsNarrow(window.innerWidth < breakpoint);
  handleResize();
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
 }, [breakpoint]);

 return isNarrow;
}

export default function SelectCalendar({ onSelectDate }) {
 const [currentDate, setCurrentDate] = useState(new Date());
 const [selected, setSelected] = useState(null);
 const isNarrow = useIsNarrow();

 const year = currentDate.getFullYear();
 const month = currentDate.getMonth();


 const firstDayIndex = new Date(year, month, 1).getDay();
 const daysInMonth = new Date(year, month + 1, 0).getDate();
 const daysInPrevMonth = new Date(year, month, 0).getDate();

 const monthName = currentDate.toLocaleString("default", { month: "long" });

 const cells = [];

 // Leading days from previous month (muted, not selectable)
 for (let i = firstDayIndex - 1; i >= 0; i--) {
  cells.push({
   label: daysInPrevMonth - i,
   type: "prev",
  });
 }

 // Days of current month
 for (let day = 1; day <= daysInMonth; day++) {
  cells.push({ label: day, type: "current", day });
 }

 // Trailing days from next month to fill the last row
 const remainder = cells.length % 7;
 if (remainder !== 0) {
  const trailingCount = 7 - remainder;
  for (let day = 1; day <= trailingCount; day++) {
   cells.push({ label: day, type: "next" });
  }
 }

 const isSelected = (day) =>
  selected &&
  selected.getFullYear() === year &&
  selected.getMonth() === month &&
  selected.getDate() === day;

 const handleSelect = (day) => {
  const newDate = new Date(year, month, day);
  setSelected(newDate);
  if (onSelectDate) onSelectDate(newDate.getTime());
 };

 const previousMonth = () => setCurrentDate(new Date(year, month - 1, 1));
 const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

 const clearDate = () => {
  setSelected(null);
  if (onSelectDate) onSelectDate(null);
 };

 const selectedLabel = selected
  ? selected.toLocaleDateString("en-US", {
     weekday: "long",
     day: "numeric",
     month: "short",
    })
  : null;

 return (
  <div style={styles.outer}>
   <div
    style={{
     ...styles.wrapper,
     ...(isNarrow ? styles.wrapperStacked : {}),
    }}
   >
    <div style={styles.calendar}>
     <div style={styles.calendarHeader}>
      <button
       style={styles.navButton}
       onClick={previousMonth}
       aria-label="Previous month"
      >
       ‹
      </button>

      <h3 style={styles.monthTitle}>
       {monthName} {year}
      </h3>

      <button
       style={styles.navButton}
       onClick={nextMonth}
       aria-label="Next month"
      >
       ›
      </button>
     </div>

     <div style={styles.calendarWeekdays}>
      {days.map((day) => (
       <div key={day} style={styles.weekday}>
        {day}
       </div>
      ))}
     </div>

     <div style={styles.calendarDays}>
      {cells.map((cell, idx) => {
       const active = cell.type === "current" && isSelected(cell.day);
       return (
        <div style={styles.dayCell} key={idx}>
         <button
          style={{
           ...styles.dayButton,
           ...(cell.type !== "current" ? styles.dayButtonMuted : {}),
           ...(active ? styles.dayButtonActive : {}),
          }}
          disabled={cell.type !== "current"}
          onClick={() => handleSelect(cell.day)}
         >
          {cell.label}
         </button>
        </div>
       );
      })}
     </div>
    </div>

    <div
     style={{
      ...styles.sidePanel,
      ...(isNarrow ? styles.sidePanelStacked : {}),
     }}
    >
     <div style={styles.iconCircle}>
      <CalendarIcon />
     </div>

     <div style={isNarrow ? styles.sidePanelStackedText : undefined}>
      <div style={styles.selectedLabel}>
       {selectedLabel || "No date selected"}
      </div>
     </div>

     <button
      style={{
       ...styles.clearButton,
       ...(isNarrow ? styles.clearButtonStacked : {}),
      }}
      onClick={clearDate}
     >
      Clear date
     </button>
    </div>
   </div>
  </div>
 );
}
