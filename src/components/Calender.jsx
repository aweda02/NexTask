import { useMemo, useState } from "react";

export default function WeekCalendar({ onSelectDate }) {
 const [selectedDate, setSelectedDate] = useState(Date.now());

 const weekDates = useMemo(() => {
  const today = new Date();

  return Array.from({ length: 7 }, (_, index) => {
   const date = new Date(today);

   // Makes today the middle date (index 3)
   date.setDate(today.getDate() + index - 3);

   return date;
  });
 }, []);

 const handleSelectDate = (date) => {
  const timestamp = date.getTime();

  setSelectedDate(timestamp);
  onSelectDate?.(timestamp);
 };

 return (
  <div className="week-calendar">
   {weekDates.map((date) => {
    const timestamp = date.getTime();

    const isSelected =
     new Date(selectedDate).toDateString() === date.toDateString();

    return (
     <button
      key={timestamp}
      className={`week-day ${isSelected ? "active" : ""}`}
      onClick={() => handleSelectDate(date)}
     >
      <span className="day-name">
       {date.toLocaleDateString("en-US", {
        weekday: "short",
       })}
      </span>

      <span className="day-number">{date.getDate()}</span>
     </button>
    );
   })}
  </div>
 );
}
