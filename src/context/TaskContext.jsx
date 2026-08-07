import React, { useContext, useEffect, useState } from 'react';
import { getData, saveData } from '../data/storage';

const TaskContext = React.createContext();

function TaskProvider({ children }) {
  const [Data, setData] = useState(() => getData());
  // console.log(`provider data ${Data}`);

  useEffect(() => {
    // console.log('i got modified');

    saveData(Data);
  }, [Data]);

  return (
    <TaskContext.Provider value={{ Data, setData }}>
      {children}
    </TaskContext.Provider>
  );
}
function useTaskContext() {
  return useContext(TaskContext);
}

export { useTaskContext, TaskProvider };
