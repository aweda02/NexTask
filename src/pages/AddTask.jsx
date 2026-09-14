import {
 FiX,
 FiCheck,
 FiTag,
 FiCalendar,
 FiBell,
 FiBriefcase,
 FiRefreshCw,
 FiFlag,
} from "react-icons/fi";
import { useParams } from "react-router-dom";
import { useTaskContext } from "../context/TaskContext.jsx";
import iconMap, { iconNames, iconsArr, colorsArr } from "../components/IconMap";
import OptionRow from "../components/OptionRow";
import Sidebar from "../components/Sidebar.jsx";
import SelectCalendar from "../components/SelectCalendar.jsx";
import Remainder from "../components/Remainder.jsx";
import PrioritySelector from "../components/PrioritySelector.jsx";
import Repeat from "../components/Repeat.jsx";
import { useNavigate } from "react-router-dom";
import { formatFullDateTime } from "../components/Time";
import React, { useState } from "react";
import "../App.css";

const fields = {
 list: {
  title: "Add List",
  showTitle: true,
  showDescription: false,
  showPriority: false,
  showRepeat: false,
  showListSelector: false,
  showColorPicker: true,
  showIconPicker: true,
  showParentTask: false,
  livePreview: true,
 },

 task: {
  title: "Add Task",
  showTitle: true,
  showDescription: true,
  showPriority: true,
  showRepeat: true,
  showListSelector: true,
  showColorPicker: false,
  showIconPicker: false,
  showParentTask: false,
  livePreview: false,
 },

 subtask: {
  title: "Add Subtask",
  showTitle: false,
  showDescription: true,
  showPriority: false,
  showRepeat: false,
  showListSelector: false,
  showColorPicker: false,
  showIconPicker: false,
  showParentTask: true,
  livePreview: false,
 },
};

function AddTask() {
 const navigate = useNavigate();
 const [selectedColor, setSelectedColor] = useState(null);
 const [selectedIcon, setSelectedIcon] = useState(null);
 const [DueDate, setDueDate] = useState(null);
 const [activePopup, setActivePopup] = useState(null);
 const [priority, setPriority] = useState("Medium");

 const SelectedIcon = iconsArr[selectedIcon];
 // live preview arr
 const [list, setList] = useState({
  title: "",
  color: "#8B5CF6",
  icon: "FiBook",
 });
 const [TaskItem, setTaskItem] = useState({
  title: "",
  description: "",
 });
 const [subTask, setsubTask] = useState({
  description: "",
 });
 function ListPreview({ list }) {
  const Icon = iconMap[list.icon];

  return (
   <div
    style={{
     marginBottom: "10px",
    }}
   >
    <h2
     style={{
      marginBottom: "10px",
      fontSize: "18px",
      wordSpacing: "-0.5px",
      color: "rgba(0,0,0,0.7)",
      fontWeight: "900",
      textTransform: "capitalize",
     }}
    >
     Preview{" "}
    </h2>
    <div className="card">
     <span style={{ backgroundColor: list.color }}></span>
     <span
      style={{
       backgroundColor: list.color,
      }}
      className="title-marker"
     >
      {" "}
      {Icon && <Icon />}
     </span>
     <h3 style={{ color: list.color }}>{list.title || "Untitled List"}</h3>
     <p>0 task</p>
     <div className="card-status">0% completed</div>
     <div className="card-progress-bar">
      <span
       style={{
        width: `${80}%`,
        backgroundColor: list.color,
       }}
       className="card-bar"
      ></span>
     </div>
    </div>
   </div>
  );
 }
 // IconFiltersection
 function IconFilter() {
  function iconClick(index) {
   setSelectedIcon(index);
   setList({
    ...list,
    icon: iconNames[index],
   });
  }
  return (
   <>
    {iconsArr.map((Icon, index) => (
     <span
      onClick={() => iconClick(index)}
      style={{
       cursor: "pointer",
       backgroundColor: selectedIcon === index ? "#84CC16" : "white",
      }}
      key={index}
      className="icon-filter"
     >
      <Icon />
     </span>
    ))}
   </>
  );
 }
 // coloFiltersection
 function ColorFilter() {
  function colorClick(index) {
   setSelectedColor(index);
   setList({
    ...list,
    color: colorsArr[index],
   });
  }
  return (
   <>
    {colorsArr.map((item, index) => (
     <span
      key={index}
      onClick={() => colorClick(index)}
      className="color-filter"
      style={{
       cursor: "pointer",
       backgroundColor: item,
       border: selectedColor === index ? "3px solid black" : "none",
      }}
     />
    ))}
   </>
  );
 }

 const { type, id, taskId } = useParams();
 const config = fields[type] || fields.task;

 const { Data, setData } = useTaskContext();
 const listitem = Data.find((item) => item.id === Number(id));
 const taskitem = listitem?.tasks.find(
  (item) => item.taskId === Number(taskId),
 );
 const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
 
 const newList = {
  id: Date.now(),
  title: list.title,
  color: list.color,
  icon: list.icon,
  tasks: [],
 };

 const newsubTasks = {
  subTaskId: Date.now(),
  subTaskDesc: subTask.description,
  completed: false,
 };

 function addList() {
  if (!list.title.trim()) return;
  const updatedData = [newList, ...Data];
  // saveData(Data);
  setData(updatedData);
  setSelectedColor(null);
  setSelectedIcon(null);
 }
 function addTask() {
  if (!listitem) return;
  if (!TaskItem.title.trim() || !TaskItem.description.trim()) return;

  const newTask = {
   taskId: Date.now(),
   taskName: TaskItem.title,
   taskDate: Date.now(),
   dueDate: DueDate || tomorrow,
   completed: false,
   important: false,
   priority: priority,
   taskDesc: TaskItem.description,
   repeat: "Never",
   subTasks: [],
  };

  const updatedData = Data.map((item) => {
   if (item.id !== listitem.id) return item;
   return {
    ...item,
    tasks: [newTask, ...item.tasks],
   };
  });
  setData(updatedData);
  // listitem.tasks.unshift(newTask);
  // saveData(Data);
  // setData(updatedData);
 }

 function addSubTask() {
  if (!taskitem) return;
  if (!subTask.description.trim()) return;

  const updatedData = Data.map((list) => {
   if (list.id !== listitem.id) return list;

   return {
    ...list,
    tasks: list.tasks.map((task) => {
     if (task.taskId !== taskitem.taskId) return task;

     return {
      ...task,
      subTasks: [newsubTasks, ...task.subTasks],
     };
    }),
   };
  });

  setData(updatedData);
  // taskitem.subTasks.unshift(newsubTasks);
  // saveData(Data);
  // setData(updatedData);
 }
 function closeAddpage() {
  navigate(-1);
 }
 function handleSave() {
  if (type === "list") {
   addList();
   navigate(-1);
  }
  if (type === "task") {
   addTask();
   navigate(-1);
  }

  if (type === "subtask") {
   addSubTask();
   navigate(-1);

   // navigate(`/ListDetails/${taskId}`);
  }
 }

 return (
  <div className="gn_wrapper">
   <Sidebar />
   <div className="ad-task-container">
    {/* Header */}
    <div className="header">
     <FiX onClick={closeAddpage} size={28} />
     <h2>{config.title}</h2>

     <FiCheck onClick={handleSave} size={28} color="#7c3aed" />
    </div>
    {/* live preview*/}
    {config.livePreview && <ListPreview list={list} />}
    {/* Title */}
    {config.showTitle && (
     <div className="field">
      <label>
       {type === "list"
        ? "List title"
        : type === "subtask"
          ? "Subtask title"
          : "Task title"}
      </label>
      <input
       type="text"
       value={type === "list" ? list.title : TaskItem.title}
       onChange={(e) => {
        type === "list"
         ? setList({
            ...list,
            title: e.target.value,
           })
         : setTaskItem({
            ...TaskItem,
            title: e.target.value,
           });
       }}
       placeholder={
        type === "list"
         ? "e.g. School"
         : type === "subtask"
           ? "e.g. Finish login page"
           : "e.g. Buy groceries"
       }
      />
     </div>
    )}
    {/* Description */}
    {config.showDescription && (
     <div className="field">
      <label>Description</label>
      <textarea
       value={type === "task" ? TaskItem.description : subTask.description}
       onChange={(e) => {
        if (type === "task") {
         setTaskItem({
          ...TaskItem,
          description: e.target.value,
         });
        } else {
         setsubTask({
          ...subTask,
          description: e.target.value,
         });
        }
       }}
      />
     </div>
    )}
    {/* Options */}
    <div className="list-section">
     {/* List */}
     {config.showListSelector && (
      <OptionRow
       icon={<FiBriefcase />}
       title={listitem.title}
       color={listitem.color}
       layout="add"
      />
     )}
     {/* Parent Task */}
     {config.showParentTask && (
      <OptionRow
       icon={<FiTag />}
       title="Parent task"
       value="Build Portfolio"
       right={true}
       layout="add"
      />
     )}
     {/* Due Date */}

     {type !== "list" && (
      <OptionRow
       popupId="due-date"
       icon={<FiCalendar />}
       title="Due date"
       value={
        (DueDate && formatFullDateTime(DueDate)) || formatFullDateTime(tomorrow)
       }
       setActivePopup={setActivePopup}
       right={true}
       click={true}
       layout="add"
       color="blue"
      />
     )}
     {/* Priority */}
     {config.showPriority && (
      <OptionRow
       popupId="priority"
       icon={<FiFlag />}
       title="Priority"
       value={priority}
       setActivePopup={setActivePopup}
       right={true}
       click={true}
       layout="add"
       color="orange"
       dot
      />
     )}
     {/* Reminder */}
     {type !== "list" && (
      <OptionRow
       popupId="remainder"
       icon={<FiBell />}
       title="Reminder"
       value="None"
       right={true}
       click={true}
       setActivePopup={setActivePopup}
       color="green"
       layout="add"
      />
     )}

     {/* Repeat */}
     {config.showRepeat && (
      <OptionRow
       popupId="repeat"
       icon={<FiRefreshCw />}
       title="Repeat"
       value="Never"
       layout="add"
       click={true}
       setActivePopup={setActivePopup}
       color="purple"
       right={true}
      />
     )}

     {/* Color Picker */}
     {config.showColorPicker && (
      <>
       <OptionRow
        icon={"🎨"}
        title="Select Color"
        layout="detail"
        value={colorsArr[selectedColor]}
       />
       <div className="color-filter-cont">
        <ColorFilter />
       </div>
      </>
     )}

     {/* Icon Picker */}
     {config.showIconPicker && (
      <>
       <OptionRow
        icon={"📚"}
        title="Select an Icon"
        layout="detail"
        value={SelectedIcon ? <SelectedIcon /> : "icon"}
       />
       <div className="color-filter-cont">
        <IconFilter />
       </div>
      </>
     )}
    </div>

    {/* 
    ================
    option row popup
    =================
    */}
    {activePopup && (
     <div className="option-row-popup">
      {/* header*/}
      <div className="row-popup-header">
       <h2>
        {activePopup === "due-date" && (
         <>
          <FiCalendar size={24} />
         </>
        )}
        {activePopup === "priority" && (
         <>
          <FiFlag size={24} />
         </>
        )}
        {activePopup === "repeat" && (
         <>
          <FiRefreshCw size={24} />
         </>
        )}
        {activePopup === "remainder" && (
         <>
          <FiBell size={24} />
         </>
        )}
        {activePopup}
       </h2>

       <span onClick={() => setActivePopup(null)} className="row-popup-fix">
        <FiX />
       </span>
      </div>

      {/* content*/}
      {activePopup === "due-date" && (
       <SelectCalendar
        onSelectDate={(date) => {
         setDueDate(date);
        }}
       />
      )}
      {/* content*/}
      {activePopup === "priority" && (
       <PrioritySelector
        onChange={(data) => {
         setPriority(data.label);
        }}
       />
      )}
      {/* content*/}
      {activePopup === "repeat" && (
       <Repeat onChange={(value) => alert(value)} />
      )}
      {/* content*/}
      {activePopup === "remainder" && (
       <Remainder onChange={(value) => alert(value)} />
      )}
      {/* button */}
      <div className="row-popup-btn-cont">
       <button onClick={() => setActivePopup(null)} className="row-popup-btn">
        Cancel
       </button>
       <button onClick={() => setActivePopup(null)} className="row-popup-btn2">
        Save
       </button>
      </div>
     </div>
    )}
    {/*
      =======================
      end of option row popup
      =======================
      */}
   </div>
  </div>
 );
}

export default AddTask;
