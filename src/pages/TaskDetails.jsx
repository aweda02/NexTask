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
import { useParams } from "react-router-dom";
import { getData } from "../data/storage";
import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";
import { FaArrowLeftLong } from "react-icons/fa6";
import Sidebar from '../components/Sidebar.jsx'
import DescriptionItem from "../components/DescriptionItem.jsx";
import "../App.css";
import OptionRow from "../components/OptionRow";

function TaskDetails() {
    const Data = getData();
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

    return (<div className='gn_wrapper'>
        <Sidebar/> 
        <div className="td-task-container">
            {/* Header */}
            <div className="td-header">
                <NavLink to={`/ListDetails/${id}`}>
                    <FaArrowLeftLong size={25} />
                </NavLink>

                <HiDotsHorizontal size={25} />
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
                    showcategory={true}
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
                    icon={<FiBriefcase />}
                    title=""
                    value={title}
                    color={color}
                />

                <OptionRow
                    icon={<FiCalendar />}
                    title="Due date"
                    value="Today"
                />

                <OptionRow
                    icon={<FiFlag />}
                    title="Priority"
                    value={priority}
                    color={color}
                    dot
                />

                <OptionRow icon={<FiBell />} title="Reminder" value="None" />

                <OptionRow
                    icon={<FiRefreshCw />}
                    title="Repeat"
                    value="Never"
                />

                <OptionRow icon={<FiTag />} title="Add subtasks" value="" />
            </div>

            {/*Task details  subtask */}
            <div className="td-subtask-cont">
                <h1>Substask</h1>
                <div className="td-subtask-wrapper">
                {subTasks?.map(item => (
                    <DescriptionItem
                        key={item.subTaskId}
                        title={item.subTaskDesc}
                        completed={item.completed}
                        layout="description"
                    />
                ))}
                </div>
                <Link
                    className="myl-header-link"
                    to={`/addtask/subtask/${id}/${subId}`}
                >
                    <button className="td-addsubtask-btn">+ Add subtask</button>
                </Link>
            </div>
        </div>
    </div>
    );
}

export default TaskDetails;
