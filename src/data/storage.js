import Data from "./task";

const STORAGE_KEY = "todo-data";

export function getData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    saveData(Data)
    return Data;
  }

  try {
    const parsed = JSON.parse(saved);

    // Make sure it's an array
    if (!Array.isArray(parsed)) {
      throw new Error("Invalid data format");
    }

    return parsed;
  } catch (err) {
    console.error(err);

    saveData(Data); // Reset storage
    return Data;
  }
}

export function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
