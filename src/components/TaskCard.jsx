import React, { useState } from "react";
// import { getData, saveData } from "../data/storage";
import { NavLink } from "react-router-dom";
import iconMap from "./IconMap";
import { Alert, OpenMenu, DeleteModal } from "./FloatingButton";
import { useFloatingButtonContext } from "../context/FloatingButtonContext.jsx";
import { useTaskContext } from "../context/TaskContext.jsx";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import "../App.css";

function TaskCard({ limitedListcard }) {
    // const [Data, setData] = useState(getData());
    const { Data, setData } = useTaskContext();

    //     {showAlert && (
    //     <Alert
    //         message="List deleted successfully!"
    //         onClose={() => setShowAlert(false)}
    //     />
    // )}

    // {/* delete modal */}
    // {openDeletmodal && <DeleteModal  />}

    // delete,edit alert,modal function
    const {
        menu,
        deleteTarget,
        setMenu,
    } = useFloatingButtonContext();

    const [activeIndex, setActiveIndex] = useState(null);
    function clicktask(index) {
        setActiveIndex(index);
    }
    const [menuIndex, setmenuIndex] = useState(null);
    function clickInfo(index) {
        setmenuIndex(index);
    }
    // return no list is data is empty
    var getDataLength = Data.length;
    if (!getDataLength > 0) {
        return <p className="tsk-empty">No List found ... create new list</p>;
    }
    const taskList = limitedListcard ? Data.slice(0, 5) : Data;
    return (
        <>
            {/* delete successful alert */}
            {/* map task card */}
            {taskList.map((data, index) => {
                // const Icon = data.icon
                const Icon = iconMap[data.icon];
                var countTasks = data.tasks.length;
                var CompletedTasks = data.tasks.filter(
                    item => item.completed === true
                );
                var countCompletedTasks = CompletedTasks.length;

                var calParcentage =
                    countTasks > 0
                        ? Math.round((countCompletedTasks / countTasks) * 100)
                        : 0;

                return (
                    <NavLink
                        key={index}
                        className="card-link"
                        to={`/ListDetails/${data.id}`}
                    >
                        <div
                            className={`card ${activeIndex === index ? "active-card" : ""} `}
                            id={data.id}
                            onMouseEnter={() => setActiveIndex(index)}
                            onMouseLeave={() => {
                                setActiveIndex(null);
                                clickInfo(null);
                            }}
                            onClick={() => clicktask(index)}
                        >
                            <span
                                style={{
                                    backgroundColor:
                                        activeIndex === index
                                            ? "white"
                                            : data.color,
                                    color: data.color
                                }}
                                className="active-info"
                                onClick={e => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setMenu(!menu);
                                    setActiveIndex(index);
                                    clickInfo(index);
                                }}
                            ></span>
                            {menuIndex === index && menu && (
                                <OpenMenu id={data.id} />
                            )}
                            <span
                                style={{
                                    backgroundColor:
                                        activeIndex === index
                                            ? "white"
                                            : data.color,
                                    color:
                                        activeIndex === index
                                            ? "rgba(0, 0, 0, 0.4)"
                                            : ""
                                }}
                                className="title-marker"
                            >
                                {" "}
                                {Icon ? <Icon /> : null}
                            </span>
                            <h3
                                style={{
                                    color:
                                        activeIndex === index
                                            ? "white"
                                            : data.color
                                }}
                            >
                                {data.title}
                            </h3>
                            <p>
                                {countTasks} {countTasks > 1 ? "tasks" : "task"}
                            </p>
                            <div className="card-status">
                                {calParcentage === 0
                                    ? "0% completed"
                                    : `${calParcentage} % completed`}
                            </div>
                            <div className="card-progress-bar">
                                <span
                                    style={{
                                        width: `${calParcentage}%`,
                                        backgroundColor:
                                            activeIndex === index
                                                ? "white"
                                                : data.color
                                    }}
                                    className="card-bar"
                                ></span>
                            </div>
                        </div>
                    </NavLink>
                );
            })}
        </>
    );
}

export default TaskCard;
