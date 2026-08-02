import React, { useState } from "react";
import { getData, saveData } from "../data/storage";
import { NavLink } from "react-router-dom";
import iconMap from "./IconMap";
import Alert from "./FloatingButton";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import "../App.css";

function TaskCard({ limitedListcard ,className}) {
    const [Data, setData] = useState(getData());
    const [openDeletmodal, setopenDeletemodal] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    function deleteList(id) {
        const updatedData = Data.filter(item => item.id !== id);
        saveData(updatedData);
        setData(getData());
    }

    function OpenMenu({ id }) {
        return (
            <div className="btn-OpenMenu">
                <span></span>
                <p
                    className="edit-btn"
                    style={{
                        color: "black",
                        padding: "10px",
                        fontSize: "16px"
                    }}
                >
                    <FiEdit2
                        size={30}
                        style={{
                            color: "#7c6aed",
                            padding: "5px",
                            backgroundColor: "rgba(70, 10, 120, 0.25)",
                            borderRadius: "3px"
                        }}
                    />
                    Edit
                </p>
                <p
                    onClick={e => {
                        e.preventDefault();
                        e.stopPropagation();
                        setMenu(!menu);
                        setopenDeletemodal(!openDeletmodal);
                    }}
                    className="delete-btn"
                    style={{
                        color: "black",
                        padding: "10px",
                        fontSize: "16px"
                    }}
                >
                    <FiTrash2
                        size={30}
                        style={{
                            color: "#ef4444",
                            backgroundColor: "rgba(255, 15, 10, 0.25)",
                            padding: "5px",
                            borderRadius: "3px",
                            marginLeft: "5px"
                        }}
                    />{" "}
                    Delete
                </p>
            </div>
        );
    }

    function DeleteModal({ id }) {
        return (
            <>
                <section className="delete-modal">
                    <div className="delete-card">
                        <div className="del-article">
                            <FiTrash2 className="del-article-icon" size={36} />
                            <h1>Delete this task?</h1>
                            <p>
                                This will permanently delete the task and cannot
                                be undone
                            </p>
                        </div>

                        <div className="del-btn-cont">
                            <button
                                onClick={e => {
                                    setMenu(false);
                                    setopenDeletemodal(!openDeletmodal);
                                }}
                            >
                                Cancel
                            </button>
                            <button
                                id="del-btn"
                                onClick={e => {
                                    setMenu(false);
                                    setShowAlert(true);
                                    setopenDeletemodal(!openDeletmodal);
                                    deleteList(id);
                                }}
                            >
                                <FiTrash2 size={26} /> Delete
                            </button>
                        </div>
                    </div>
                </section>
            </>
        );
    }

    var [activeIndex, setActiveIndex] = useState(null);
    const [menu, setMenu] = useState(false);
    function clicktask(index) {
        setActiveIndex(index);
    }
    var getDataLength = Data.length;
    if (!getDataLength > 0) {
        return <p className="tsk-empty">No List found ... create new list</p>;
    }
    const taskList = limitedListcard ? Data.slice(0, 5) : Data;
    return (
        <>
            {showAlert && (
                <Alert
                    message="Task deleted successfully!"
                    onClose={() => setShowAlert(false)}
                />
            )}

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
                    <>
                        {openDeletmodal && <DeleteModal id={data.id} />}
                        <NavLink
                            key={data.id}
                            className="card-link"
                            to={`/ListDetails/${data.id}`}
                        >
                            <div
                                className={`card ${activeIndex === index ? "active-card" : ""} ${className}`}
                                key={data.id}
                                id={data.id}
                                onMouseEnter={() => setActiveIndex(index)}
                                onMouseLeave={() => setActiveIndex(null)}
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
                                    }}
                                ></span>
                                {activeIndex === index && menu && (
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
                                    {countTasks}{" "}
                                    {countTasks > 1 ? "items" : "item"}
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
                    </>
                );
            })}
        </>
    );
}

export default TaskCard;
