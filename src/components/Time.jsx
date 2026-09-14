export function formatDayMonth(timestamp = Date.now()) {
 return new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "long",
 }).format(new Date(timestamp));
}

export function formatFullDateTime(timestamp = Date.now()) {
 return new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
 }).format(new Date(timestamp));
}

export function formatTime(timestamp = Date.now()) {
 return new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
 }).format(new Date(timestamp));
}
