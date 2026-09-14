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
import { Link } from "react-router-dom";
import { useTaskContext } from "../context/TaskContext.jsx";
import iconMap, { iconNames, iconsArr, colorsArr } from "../components/IconMap";
import OptionRow from "../components/OptionRow";
import Sidebar from "../components/Sidebar.jsx";
import SelectCalendar from "../components/SelectCalendar.jsx";
import Remainder from "../components/Remainder.jsx";
import PrioritySelector from "../components/PrioritySelector.jsx";
import Repeat from "../components/Repeat.jsx";
import { formatFullDateTime } from "../components/Time";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import "../App.css";
import { saveData } from "../data/storage.js";

const fields = {
 list: {
  title: "Edit List",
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
  title: "Edit Task",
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
  title: "Edit Subtask",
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

function EditTask() {
 const navigate = useNavigate();
 const [selectedColor, setSelectedColor] = useState(null);
 const [selectedIcon, setSelectedIcon] = useState(null);
 const [activePopup, setActivePopup] = useState(null);
 const SelectedIcon = iconsArr[selectedIcon];

 const { type, id, taskId, subId } = useParams();
 const config = fields[type] || fields.list;
 // alert(JSON.stringify(config));

 const { Data, setData } = useTaskContext();
 const listitem = Data.find((item) => item.id === Number(id));
 const taskitem = listitem?.tasks.find(
  (item) => item.taskId === Number(taskId),
 );
 const subitem = taskitem?.subTasks.find(
  (item) => item.subTaskId === Number(subId),
 );
 const { id: listItemId, title, color, icon, tasks } = listitem || {};

 const [list, setList] = useState({
  ...listitem,
 });
 const [TaskItem, setTaskItem] = useState({
  ...taskitem,
 });
 const [subTask, setsubTask] = useState({
  ...subitem,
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
     Live preview of single list item{" "}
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

 const newList = {
  id: Date.now(),
  title: list.title,
  color: list.color,
  icon: list.icon,
  tasks: [],
 };
 const newTask = {
  taskId: Date.now(),
  taskName: TaskItem.title,
  taskDate: "27 May",
  completed: false,
  important: false,
  priority: "medium",
  taskDesc: TaskItem.description,
  repeat: "Never",
  subTasks: [],
 };
 const newsubTasks = {
  subTaskId: Date.now(),
  subTaskDesc: subTask.description,
  completed: false,
 };

 function updateList() {
  if (!list.title.trim()) return;
  const updatedData = Data.map((item) =>
   item.id === listItemId ? list : item,
  );
  setData(updatedData);
 }
 function updateTask() {
  if (!listitem) return;
  if (!TaskItem.taskName.trim() || !TaskItem.taskDesc.trim()) return;
  const updatedData = Data.map((list) => {
   if (list.id !== listItemId) return list;
   return {
    ...list,
    tasks: list.tasks.map((task) =>
     task.taskId === taskitem.taskId ? TaskItem : task,
    ),
   };
  });
  setData(updatedData);
 }

 function updateSubTask() {
  if (!taskitem) return;
  if (!subTask.subTaskDesc.trim()) return;
  const updatedData = Data.map((list) => {
   if (list.id !== listItemId) return list;
   return {
    ...list,
    tasks: list.tasks.map((task) => {
     if (task.taskId !== Number(taskId)) return task;
     return {
      ...task,
      subTasks: task.subTasks.map((sub) =>
       sub.subTaskId === Number(subId) ? subTask : sub,
      ),
     };
    }),
   };
  });
  setData(updatedData);
 }

 function closeAddpage() {
  navigate(-1);
 }
 function handleSave() {
  if (type === "list") {
   updateList();
   navigate(-1);
  }
  if (type === "task") {
   updateTask();
   navigate(-1);
  }
  if (type === "subtask") {
   updateSubTask();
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
       value={type === "list" ? list.title : TaskItem.taskName}
       onChange={(e) => {
        if (type === "list") {
         setList({
          ...list,
          title: e.target.value,
         });
        } else {
         setTaskItem({
          ...TaskItem,
          taskName: e.target.value,
         });
        }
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
       value={type === "task" ? TaskItem.taskDesc : subTask.subTaskDesc}
       onChange={(e) => {
        if (type === "task") {
         setTaskItem({
          ...TaskItem,
          taskDesc: e.target.value,
         });
        } else {
         setsubTask({
          ...subTask,
          subTaskDesc: e.target.value,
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
      <OptionRow icon={<FiBriefcase />} title="List" value="My work" />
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
        (TaskItem.dueDate && formatFullDateTime(TaskItem.dueDate)) || null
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
       value={TaskItem.priority}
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
       icon={<FiBell />}
       popupId="remainder"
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
       right={true}
       click={true}
       setActivePopup={setActivePopup}
       color="purple"
       layout="add"
      />
     )}

     {/* Add Subtasks */}

     {/* {type === "task" && (
      <OptionRow icon={<FiTag />}
      title="Add subtasks" value="" 
      right={true}
      layout='add'
      />
     )}*/}

     {/* Color Picker */}
     {config.showColorPicker && (
      <>
       <OptionRow
        icon={"🎨"}
        title="Select Color"
        value={colorsArr[selectedColor]}
        layout="add"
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
        value={SelectedIcon ? <SelectedIcon /> : "icon"}
        layout="add"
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
         // setDueDate(date);
         setTaskItem({
          ...TaskItem,
          dueDate: date,
         });
        }}
       />
      )}
      {/* content*/}
      {activePopup === "priority" && (
       <PrioritySelector
        onChange={(data) => {
         // setPriority(data.label);
         setTaskItem({
          ...TaskItem,
          priority: data.label,
         });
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

export default EditTask;
