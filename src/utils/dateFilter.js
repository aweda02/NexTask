export const isToday = timestamp => {
 const today = new Date();
 const date = new Date(timestamp);

 return (
  date.getDate() === today.getDate() &&
  date.getMonth() === today.getMonth() &&
  date.getFullYear() === today.getFullYear()
 );
};

export const isTomorrow = timestamp => {
 const today = new Date();

 const tomorrow = new Date(today);
 tomorrow.setDate(today.getDate() + 1);

 const date = new Date(timestamp);

 return (
  date.getDate() === tomorrow.getDate() &&
  date.getMonth() === tomorrow.getMonth() &&
  date.getFullYear() === tomorrow.getFullYear()
 );
};

export const isFriday = timestamp => {
 const date = new Date(timestamp);

 return date.getDay() === 5;
};

export const isLater = timestamp => {
 const today = new Date();
 const date = new Date(timestamp);

 const tomorrow = new Date(today);
 tomorrow.setDate(today.getDate() + 1);

 today.setHours(0, 0, 0, 0);
 tomorrow.setHours(0, 0, 0, 0);
 date.setHours(0, 0, 0, 0);

 return date > tomorrow;
};
