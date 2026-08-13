import CheckBox from "./CheckBox.jsx";
import { NavLink } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { FaRegStar, FaArrowUpRightDots } from "react-icons/fa6";
import React, { useState } from "react";
import { HiDotsVertical } from "react-icons/hi";
import { PiDotsSixVerticalBold } from "react-icons/pi";
import { OpenMenu } from "./FloatingButton";
import "../App.css";
function DescriptionItem({
    title,
    color,
    id,
    taskid,
    subId,
    date,
    time,
    completed,
    important,
    setImportant,
    showTime,
    category,
    showcategory,
    showTaskIcon,
    showSubtaskIcon,
    showDate,
    isMenuOpen,
    onMenuToggle,
    closeMenu,
    layout = "dashboard"
}) {
    var [useImportant, setuseImportant] = useState(setImportant);

    function toggleImportant() {
        setuseImportant(!useImportant);
    }
    return (
        <>
            {/* delete modal*/}
            {layout === "dashboard" && (
                <div className="dh-discription-item">
                    <CheckBox checked={completed} />
                    <div>
                        <div>
                            <h4>
                                {title.length > 20
                                    ? title.slice(0, 20) + " " + "..."
                                    : title}
                            </h4>
                            {showcategory && <span>{category}</span>}
                        </div>
                        {showTime && <p>{time}</p>}
                    </div>

                    {important && (
                        <span className="star-icon">
                            <FaStar className="star" />
                        </span>
                    )}
                </div>
            )}
            {layout === "description" && (
                <div className="dh-discription-item">
                    <CheckBox checked={completed} />
                    <div>
                        <div>
                            <h4>{title}</h4>
                            {showcategory && <span>{category}</span>}
                        </div>
                        {showTime && <p>{time}</p>}
                    </div>

                    {important && (
                        <span className="star-icon">
                            <FaStar className="star" />
                        </span>
                    )}
                </div>
            )}
            {layout === "descriptionHeader" && (
                <div className="descriptionHeader">
                    <CheckBox checked={completed} />
                    <div>
                        <h4>{title}</h4>
                        <div>
                            <span style={{ backgroundColor: color }}>
                                {category}
                            </span>
                        </div>
                    </div>

                    {important ? (
                        <span className="star-icon">
                            <FaStar />
                        </span>
                    ) : (
                        <span className="star-icon1">
                            <FaRegStar />
                        </span>
                    )}
                </div>
            )}
            {layout === "details" && (
                <div className="dt-discription-item ">
                    {showSubtaskIcon && (
                        <div className="dt-description-toggle dt_icon">
                            <PiDotsSixVerticalBold />
                        </div>
                    )}
                    {showTaskIcon && (
                        <div className="dt-description-toggle dt_icon">
                            <FaArrowUpRightDots />
                        </div>
                    )}

                    <CheckBox checked={completed} />
                    <NavLink
                        className=" dt-description-link descriptionn-link"
                        to={`/taskdetails/${id}/${taskid}`}
                    >
                        <div>
                            <h6>{title}</h6>
                            {showDate && <p>{date}</p>}
                        </div>
                    </NavLink>
                    {important && (
                        <div
                            className="dt-star-icon-cont"
                            onClick={toggleImportant}
                        >
                            {useImportant ? (
                                <span className="dt-star-icon">
                                    <FaStar className="dt-star" />
                                </span>
                            ) : (
                                <span className="dt-star-icon2">
                                    <FaRegStar className="dt-star" />
                                </span>
                            )}
                        </div>
                    )}

                    <div className="dt-description-toggle">
                        <HiDotsVertical
                            onClick={e => {
                                e.preventDefault();
                                e.stopPropagation();
                                onMenuToggle();
                            }}
                        />

                        {isMenuOpen && (
                            <OpenMenu
                                id={id}
                                taskid={taskid}
                             subId={subId}
                                closeMenu={closeMenu}
                            />
                        )}
                    </div>
                </div>
            )}
        </>
    );
}

export default DescriptionItem;
