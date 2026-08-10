import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import DescriptionItem from "../components/DescriptionItem.jsx";
import { HiDotsHorizontal } from "react-icons/hi";
import iconMap from "../components/IconMap.jsx";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useParams } from "react-router-dom";
import { NavLink } from "react-router-dom";
// import { getData} from "../data/storage";
import { useTaskContext } from "../context/TaskContext.jsx";

import "../App.css";

function ListDetails() {
    const [openMenuId, setOpenMenuId] = useState(null);

    const { Data } = useTaskContext();
    const { id } = useParams();
    const listItem = Data.find(item => item.id === Number(id));
    if (!listItem) {
        return <h2>List item not found</h2>;
    }
    const { title, count, color, icon, tasks } = listItem;
    var countTasks = tasks.length;
    var CompletedTasks = tasks.filter(item => item.completed === true);
    var countCompletedTasks = CompletedTasks.length;
    var calParcentage =
        countTasks > 0
            ? Math.round((countCompletedTasks / countTasks) * 100)
            : 0;
    const Icon = iconMap[listItem.icon] || RiCalendarTodoFill;

    return (
        <div className="gn_wrapper">
            <Sidebar />
            <section className="ldt-cont">
                {/* ldt-header section*/}
                <header className="ldt-header">
                    <div className="ldt-header-icon">
                        <Link className="ldt-header-link" to="/mylists">
                            <FaArrowLeftLong />
                        </Link>
                    </div>
                    <h2 style={{ color: color }}>List Details</h2>
                    <div className="ldt-header-icon">
                        <HiDotsHorizontal />
                    </div>
                </header>
                {/*ldt list section*/}
                <div className="ldt-list-cont">
                    <div className="ldt-list">
                        <div
                            style={{ backgroundColor: color }}
                            className="ldt-icon"
                        >
                            <Icon />
                        </div>
                        <div className="ldt-article">
                            <h2>{title}</h2>
                            <p>
                                {countTasks} {countTasks > 1 ? "tasks" : "task"}
                            </p>
                            <p>
                                {calParcentage === 0
                                    ? "0% completed"
                                    : `${calParcentage} % completed`}
                            </p>
                            <span className="ldt-progress-bar">
                                <span
                                    style={{
                                        width: `${calParcentage}%`,
                                        backgroundColor: color
                                    }}
                                    className="ldt-progress"
                                ></span>
                            </span>
                        </div>
                    </div>
                </div>
                {/*ldt nav-bar*/}
                <div className="ldt-nav-cont">
                    <NavLink
                        style={{
                            color: color,
                            borderColor: color,
                            borderBottomLeftRadius: "3px",
                            borderBottomRightRadius: "0px"
                        }}
                        className="ltd-nav-link"
                        to={`/ListDetails/${listItem.id}`}
                    >
                        <div className="ldt-nav-item">
                            <h2>Task({countTasks})</h2>
                        </div>
                    </NavLink>
                    <NavLink
                        className="ltd-nav-link"
                        to={`/Statistics/${listItem.id}`}
                    >
                        <div className="ldt-nav-item">
                            <h2>Statistics</h2>
                        </div>
                    </NavLink>
                </div>
                {/*fab section*/}
                <div className="ldt-discription-wrapper">
                    {tasks.map((task, index) => {
                        return (
                            <DescriptionItem
                                key={index}
                                id={id}
                                taskid={task.taskId}
                                title={task.taskName}
                                date={task.taskDate}
                                completed={task.completed}
                                important={true}
                                setImportant={task.important}
                                showTaskIcon={true}
                                showDate={true}
                                isMenuOpen={openMenuId === task.taskId}
                                onMenuToggle={() => {
                                    setOpenMenuId(prev =>
                                        prev === task.taskId ? null : task.taskId
                                    );
                                }}
                                closeMenu={() => setOpenMenuId(null)}
                                layout="details"
                            />
                        );
                    })}
                </div>
                <Link className="myl-header-link" to={`/addtask/task/${id}`}>
                    <button className="fab">+</button>
                </Link>
                {/*end of fab setion*/}
            </section>
            {/* navbar*/}
            <Navbar />
        </div>
    );
}
export default ListDetails;
