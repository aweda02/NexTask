import React, { useState } from "react";
import {
    FiX,
    FiCheck,
    FiBriefcase,
    FiCalendar,
    FiFlag,
    FiBell,
    FiRefreshCw,
    FiTag,
    FiChevronRight
} from "react-icons/fi";
import { HiDotsHorizontal } from "react-icons/hi";
// import { HiDotsVertical } from 'react-icons/hi';
import { useParams } from "react-router-dom";
// import { getData } from "../data/storage";
import {useTaskContext} from '../context/TaskContext.jsx'
import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";
import { FaArrowLeftLong } from "react-icons/fa6";
import Sidebar from '../components/Sidebar.jsx'
import DescriptionItem from "../components/DescriptionItem.jsx";
import "../App.css";
import OptionRow from "../components/OptionRow";

function TaskDetails() {
const [openMenuId, setOpenMenuId] = useState(null);


    const {Data} = useTaskContext();
    const { id, subId } = useParams();
    const listItem = Data.find(item => item.id === Number(id));
    const { title, count, color, icon, tasks } = listItem;
    const currentTask = tasks.find(item => item.taskId === Number(subId));

    const {
        taskId,
        taskDate,
        taskName,
        taskDesc,
        completed,
        important,
        priority,
        subTasks
    } = currentTask;
    
    const countSubtask = subTasks.length;
    const Completedsubtask = subTasks.filter((item)=> item.completed === true);
    const countCompletedsubtask = Completedsubtask.length
   var  showSubtaskCount = `${countCompletedsubtask}/${countSubtask} completed`

    return (<div className='gn_wrapper'>
        <Sidebar/> 
        <div className="td-task-container">
            {/* Header */}
            <div className="td-header">
                <NavLink to={`/ListDetails/${id}`}>
                    <FaArrowLeftLong size={25} />
                </NavLink>

                <HiDotsHorizontal size={25} style={{cursor:'pointer'}} />
            </div>
            {/* import Description components*/}
            <div className="td-description-cont">
                <DescriptionItem
                    id={id}
                    color={color}
                    title={taskName}
                    completed={completed}
                    important={important}
                    category={title}
                    layout="descriptionHeader"
                />
            </div>
            {/* Title */}
            <div className="td-list-desc-cont">
                <h3>Description</h3>
                <p>{taskDesc}</p>
            </div>

            {/* List */}
            <div className="td-list-section ">
                <OptionRow
                    icon={<FiCalendar />}
                    title="Due date"
                    value="Today"
                    layout='detail'
                />

                <OptionRow
                    icon={<FiFlag />}
                    title="Priority"
                    value={priority}
                    color={color}
                    layout='detail'
                    dot
                />

                <OptionRow icon={<FiBell />} title="Reminder"
                 value="10:00AM"
                layout='detail'
                 />

                <OptionRow
                    icon={<FiRefreshCw />}
                    title="Created"
                    value='May 26,2027 at 10:30Am'
                    layout='detail'
                />

                <OptionRow icon={<FiTag />}
                 title="subtasks"
                 layout='detail'
                 right={true}
                  value={showSubtaskCount} />
            </div>

            {/*Task details  subtask */}
            <div className="td-subtask-cont">
                <h1>Substask
                     <Link
                    className="myl-header-link "
                    to={`/addtask/subtask/${id}/${subId}`}
                >
                    <button className="td-addsubtask-btn td-addsubtask-btn-lp">+ Add subtask</button>
                </Link></h1>
                <div className="td-subtask-wrapper">
                {subTasks?.map(item => (
                    <DescriptionItem
                        key={item.subTaskId}
                        id={Number(id)}
                        taskid={taskId}
                        subId={item.subTaskId}
                        title={item.subTaskDesc}
                        completed={item.completed}
                        isMenuOpen={openMenuId === item.subTaskId}
                                onMenuToggle={() => {
                                    setOpenMenuId(prev =>
                                        prev === item.subTaskId ? null : item.subTaskId
                                    );
                                }}
                                closeMenu={() => setOpenMenuId(null)}
                        layout="details"
                        showSubtaskIcon={true}
                    />
                ))}
                </div>
                <Link
                    className="myl-header-link"
                    to={`/addtask/subtask/${id}/${subId}`}
                >
                    <button className="td-addsubtask-btn td-addsubtask-btn-mb">+ Add subtask</button>
                </Link>
            </div>
        </div>
    </div>
    );
}

export default TaskDetails;
