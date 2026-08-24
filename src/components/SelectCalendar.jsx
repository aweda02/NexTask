import { useState } from "react";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const styles = {
 calendar: {
  width: "100%",
  maxWidth: "250px",
  height: "auto",
  clear: "both",
 },

 calendarHeader: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
 },

 calendarDays: {
  display: "grid",
  gridTemplateColumns: "repeat(7, 1fr)",
  gap: "8px",
 },

 calendarWeekdays: {
  display: "grid",
  gridTemplateColumns: "repeat(7, 1fr)",
  gap: "8px",
  margin: "20px 0 10px",
  textAlign: "center",
  opacity: "0.6",
 },

 button: {
  aspectRatio: "1",
  border: "none",
  borderRadius: "50%",
  cursor: "pointer",
  backgroundColor: "#7c3aed",
  opacity: "0.4",
 },
};

export default function SelectCalendar({ onSelectDate }) {
 const [currentDate, setCurrentDate] = useState(new Date());
 const [active, setActive] = useState(null);

 const year = currentDate.getFullYear();
 const month = currentDate.getMonth();

 const firstDay = new Date(year, month, 1).getDay();

 const daysInMonth = new Date(year, month + 1, 0).getDate();

 const monthName = currentDate.toLocaleString("default", {
  month: "long",
 });

 const calendarDays = [];

 // Empty spaces before the first day
 for (let i = 0; i < firstDay; i++) {
  calendarDays.push(<div key={`empty-${i}`} />);
 }

 // Actual days
 for (let day = 1; day <= daysInMonth; day++) {
  calendarDays.push(
   <button
    style={{ ...styles.button, opacity: active === day ? 1 : 0.5 }}
    key={day}
    onClick={() => {
     setActive(day);
     const selectedDate = new Date(year, month, day).getTime();

     onSelectDate(selectedDate);
    }}
   >
    {day}
   </button>,
  );
 }

 const previousMonth = () => {
  setCurrentDate(new Date(year, month - 1, 1));
 };

 const nextMonth = () => {
  setCurrentDate(new Date(year, month + 1, 1));
 };

 return (
  <div style={styles.calendar} className="calendar">
   <div style={styles.calendarHeader} className="calendar-header">
    <button
     style={{
      color: "#7c3aed",
      backgroundColor: "transparent",
      border: "none",
      padding: "2px 1px",
      fontSize: "25px",
     }}
     onClick={previousMonth}
    >
     ←
    </button>

    <h3>
     {monthName} {year}
    </h3>

    <button
     style={{
      color: "#7c3aed",
      border: "none",
      backgroundColor: "transparent",
      padding: "2px 1px",
      fontSize: "25px",
     }}
     onClick={nextMonth}
    >
     →
    </button>
   </div>

   <div style={styles.calendarWeekdays} className="calendar-weekdays">
    {days.map((day) => (
     <div key={day}>{day}</div>
    ))}
   </div>

   <div style={styles.calendarDays} className="calendar-days">
    {calendarDays}
   </div>
  </div>
 );
}
