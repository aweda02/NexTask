import { useEffect, useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { getData, saveData } from "../data/storage";
import { useFloatingButtonContext } from "../context/FloatingButtonContext.jsx";
import { useTaskContext } from "../context/TaskContext.jsx";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "../App.css";

export function Alert({ message, onClose }) {
    useEffect(() => {
        const timer = setTimeout(onClose, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="alert">
            <div className="alert-content">
                <span className="icon">✓</span>
                <p>{message}</p>
            </div>

            <div className="progress"></div>
        </div>
    );
}

export function OpenMenu({ id, taskid, subId, closeMenu }) {
    const {
        setopenDeletemodal,
        setMenu,
        setDeleteTarget,
        openDeletmodal,
        menu
    } = useFloatingButtonContext();
    const navigate = useNavigate();

    return (
        <div className="btn-OpenMenu">
            <span></span>
            {/* <Link style={{ textDecoration: 'none' }} to={`/edittask/list/${id}`}> */}
            <p
                onClick={e => {
                    e.preventDefault();
                    e.stopPropagation();
                       if (taskid === undefined) {
                                    // Edit List
                                   navigate(`/edittask/list/${id}`);
                                   
                                } else if (subId === undefined) {
                                    // Edit Task
             navigate(`/edittask/task/${Number(id)}/${taskid}`);
             
                                } else {
                                 // Edit subtask
                                 navigate(`/edittask/subtask/${Number(id)}/${taskid}/${subId}`);
                                 
                                }
                }}
                className="edit-btn"
                style={{
                    padding: "10px",
                    fontSize: "18px"
                }}
            >
                <FiEdit2
                    size={18}
                    style={{
                        opacity: "1"
                    }}
                />
                Edit
            </p>
            {/* </Link> */}
            <p
                onClick={e => {
                    e.preventDefault();
                    e.stopPropagation();
                    setMenu(!menu);
                    setDeleteTarget({ id: id, taskid: taskid, subId: subId });
                    setopenDeletemodal(!openDeletmodal);
                    closeMenu();
                }}
                className="delete-btn"
                style={{
                    padding: " 10px",
                    fontSize: "18px"
                }}
            >
                <FiTrash2
                    size={18}
                    style={{
                        color: "#fd0707",
                        opacity: "1"
                    }}
                />{" "}
                Delete
            </p>
        </div>
    );
}

export function DeleteModal() {
    const { Data, setData } = useTaskContext();
    const {
        setopenDeletemodal,
        openDeletmodal,
        setMenu,
        setShowAlert,
        deleteTarget,
        setAlertmessage
    } = useFloatingButtonContext();
    const { id, taskid, subId } = deleteTarget;

    function deleteList(id) {
        const updatedData = Data.filter(item => item.id !== id);
        setData(updatedData);
        setAlertmessage("List deleted sucessfully!")
    }

    function deleteTask(id, taskid) {
        const updatedData = Data.map(item => {
            if (item.id !== Number(id)) {
                return item;
            }
            return {
                ...item,
                tasks: item.tasks.filter(task => task.taskId !== taskid)
            };
        });
        setData(updatedData);
        setAlertmessage("Task deleted sucessfully!")
    }

    function deleteSubTask(id, taskid, subId) {
        const updatedData = Data.map(item => {
            if (item.id !== Number(id)) return item;

            return {
                ...item,
                tasks: item.tasks.map(task => {
                    if (task.taskId !== taskid) return task;

                    return {
                        ...task,
                        subTasks: task.subTasks.filter(
                            subtask => subtask.subTaskId !== subId
                        )
                    };
                })
            };
        });
       setAlertmessage("Subtask deleted sucessfully!")
        setData(updatedData);
    }
    return (
        <>
            <section className="delete-modal">
                <div className="delete-card">
                    <div className="del-article">
                        <FiTrash2 className="del-article-icon" size={36} />
                        <h1>Delete this task?</h1>
                        <p>
                            This will permanently delete the task and cannot be
                            undone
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

                                if (taskid === undefined) {
                                    // Delete List
                                    deleteList(id);
                                    // alert('i am List');
                                } else if (subId === undefined) {
                                    // Delete Task
                                    // alert('i am task');
                                    deleteTask(id, taskid);
                                } else {
                                    // Delete SubTask
                                    // alert('i am subtask');
                                    deleteSubTask(id, taskid, subId);
                                }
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
