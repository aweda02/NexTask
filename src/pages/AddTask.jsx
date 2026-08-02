import {
    FiX,
    FiCheck,
    FiRefreshCw,
    FiTag,
    FiChevronRight,
    FiHome,
    FiBook,
    FiUser,
    FiSettings,
    FiCalendar,
    FiBell,
    FiStar,
    FiHeart,
    FiBriefcase,
    FiCode,
    FiFolder,
    FiCamera,
    FiShoppingCart,
    FiMusic,
    FiCoffee,
    FiGift,
    FiGlobe,
    FiFlag,
    FiEdit,
    FiCheckSquare
} from "react-icons/fi";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { getData, saveData } from "../data/storage";
import iconMap, { iconNames, iconsArr } from "../components/IconMap";
import OptionRow from "../components/OptionRow";
import Sidebar from '../components/Sidebar.jsx'
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import "../App.css";

const colorsArr = [
    "#3B82F6", // Blue
    "#8B5CF6", // Purple
    "#10B981", // Emerald
    "#F97316", // Orange
    "#EC4899", // Pink
    "#EAB308", // Yellow
    "#14B8A6", // Teal
    "#EF4444", // Red
    "#64748B", // Slate
    "#06B6D4", // Sky
    "#6366F1", // Indigo
    "#84CC16", // Lime
    "#F43F5E", // Rose
    "#A855F7", // Violet
    "#0EA5E9", // Light Blue
    "#22C55E", // Green
    "#D946EF", // Fuchsia
    "#F59E0B", // Amber
    "#78716C", // Stone
    "#1D4ED8" // Deep Blue
];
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
        livePreview: true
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
        livePreview: false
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
        livePreview: false
    }
};

function AddTask() {
    const navigate = useNavigate();
    const [selectedColor, setSelectedColor] = useState(null);
    const [selectedIcon, setSelectedIcon] = useState(null);
    const SelectedIcon = iconsArr[selectedIcon];
    // live preview arr
    const [list, setList] = useState({
        title: "",
        color: "#8B5CF6",
        icon: "FiBook"
    });
    const [TaskItem, setTaskItem] = useState({
        title: "",
        description: ""
    });
    const [subTask, setsubTask] = useState({
        description: ""
    });
    function ListPreview({ list }) {
        const Icon = iconMap[list.icon];

        return (
            <div
                style={{
                    marginBottom: "10px"
                }}
            >
                <h2
                    style={{
                        marginBottom: "10px",
                        fontSize: "18px",
                        wordSpacing: "-0.5px",
                        color: "rgba(0,0,0,0.7)",
                        fontWeight: "900",
                        textTransform: "capitalize"
                    }}
                >
                    Live preview of single list item{" "}
                </h2>
                <div className="card">
                    <span style={{ backgroundColor: list.color }}></span>
                    <span
                        style={{
                            backgroundColor: list.color
                        }}
                        className="title-marker"
                    >
                        {" "}
                        {Icon && <Icon />}
                    </span>
                    <h3 style={{ color: list.color }}>
                        {list.title || "Untitled List"}
                    </h3>
                    <p>0 task</p>
                    <div className="card-status">0% completed</div>
                    <div className="card-progress-bar">
                        <span
                            style={{
                                width: `${80}%`,
                                backgroundColor: list.color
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
                icon: iconNames[index]
            });
        }
        return (
            <>
                {iconsArr.map((Icon, index) => (
                    <span
                        onClick={() => iconClick(index)}
                        style={{
                            backgroundColor:
                                selectedIcon === index ? "#84CC16" : "white"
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
                color: colorsArr[index]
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
                            backgroundColor: item,
                            border:
                                selectedColor === index
                                    ? "3px solid black"
                                    : "none"
                        }}
                    />
                ))}
            </>
        );
    }

    const { type, id, taskId } = useParams();
    const config = fields[type] || fields.task;

    const [data, setData] = useState(getData());
    const listitem = data.find(item => item.id === Number(id));
    const taskitem = listitem?.tasks.find(
        item => item.taskId === Number(taskId)
    );

    const newList = {
        id: Date.now(),
        title: list.title,
        color: list.color,
        icon: list.icon,
        tasks: []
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
        subTasks: []
    };
    const newsubTasks = {
        subTaskId: Date.now(),
        subTaskDesc: subTask.description,
        completed: false
    };

    function addList() {
        if (!list.title.trim()) return;
        data.unshift(newList);
        saveData(data);
        setData(getData());
        setSelectedColor(null);
        setSelectedIcon(null);
    }
    function addTask() {
        if (!listitem) return;
        if (!TaskItem.title.trim() || !TaskItem.description.trim()) return;
        listitem.tasks.unshift(newTask);
        saveData(data);
        setData(getData());
    }

    function addSubTask() {
        if (!taskitem) return;
        if (!subTask.description.trim()) return;
        taskitem.subTasks.unshift(newsubTasks);
        saveData(data);
        setData(getData());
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

    return (<div className='gn_wrapper'>
        <Sidebar/> 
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
                        onChange={e => {
                            type === "list"
                                ? setList({
                                      ...list,
                                      title: e.target.value
                                  })
                                : setTaskItem({
                                      ...TaskItem,
                                      title: e.target.value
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
                        value={
                            type === "task"
                                ? TaskItem.description
                                : subTask.description
                        }
                        onChange={e => {
                            if (type === "task") {
                                setTaskItem({
                                    ...TaskItem,
                                    description: e.target.value
                                });
                            } else {
                                setsubTask({
                                    ...subTask,
                                    description: e.target.value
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
                        title="List"
                        value="My work"
                        right={true}
                    />
                )}
                {/* Parent Task */}
                {config.showParentTask && (
                    <OptionRow
                        icon={<FiTag />}
                        title="Parent task"
                        value="Build Portfolio"
                        right={true}
                    />
                )}
                {/* Due Date */}
                {type !== "list" && (
                    <OptionRow
                        icon={<FiCalendar />}
                        title="Due date"
                        value="Today"
                        right={true}
                    />
                )}
                {/* Priority */}
                {config.showPriority && (
                    <OptionRow
                        icon={<FiFlag />}
                        title="Priority"
                        value="Medium"
                        right={true}
                        dot
                    />
                )}
                {/* Reminder */}
                {type !== "list" && (
                    <OptionRow
                        icon={<FiBell />}
                        title="Reminder"
                        value="None"
                        right={true}
                    />
                )}

                {/* Repeat */}
                {config.showRepeat && (
                    <OptionRow
                        icon={<FiRefreshCw />}
                        title="Repeat"
                        value="Never"
                        right={true}
                    />
                )}

                {/* Add Subtasks */}
                {type === "task" && (
                    <OptionRow
                        icon={<FiTag />}
                        title="Add subtasks"
                        value=""
                        right={true}
                    />
                )}

                {/* Color Picker */}
                {config.showColorPicker && (
                    <>
                        <OptionRow
                            icon={"🎨"}
                            title="Select Color"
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
                            value={SelectedIcon ? <SelectedIcon /> : "icon"}
                        />
                        <div className="color-filter-cont">
                            <IconFilter />
                        </div>
                    </>
                )}
            </div>
        </div>
        </div>
    );
}

export default AddTask;
