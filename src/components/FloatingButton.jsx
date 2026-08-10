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

export function OpenMenu({ id, taskid, closeMenu }) {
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
                    navigate(`/edittask/list/${id}`);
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
                    setDeleteTarget({ id: id, taskid: taskid });
                    setopenDeletemodal(!openDeletmodal);
                    closeMenu()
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
    // const [Data, setData] = useState(getData());
    const { Data, setData } = useTaskContext();
    const {
        setopenDeletemodal,
        openDeletmodal,
        setMenu,
        setShowAlert,
        deleteTarget
    } = useFloatingButtonContext();
    const { id, taskid } = deleteTarget;

    function deleteList(id) {
        const updatedData = Data.filter(item => item.id !== id);
        // saveData(updatedData);
        // setData(getData());
        setData(updatedData);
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
        // alert(typeof id + "taskid" + typeof taskid);
        // alert(`show ${JSON.stringify(updatedData, null)}`);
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

                                if (taskid === null || taskid === undefined) {
                                    // delete List
                                    deleteList(id);
                                } else {
                                    // delete Task
                                    deleteTask(id, taskid);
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
