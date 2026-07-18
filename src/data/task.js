import { RiCalendarTodoFill } from "react-icons/ri";
import { FaShoppingCart, FaRegUser, FaRegFolder } from "react-icons/fa";

const Data = [
    {
    id:1,
    title: "School",
    color: "rgba(70, 10, 120, 0.7)",
    icon: "RiCalendarTodoFill",
    tasks:[
     {taskId:1,
     taskDate:"27 May",
     taskName:"Basic Science",
     taskDesc:"Complete the basic science teaching",
     completed:false,
     important:true,
     priority:"medium",
     subTasks:[
      {
     subTaskId:1,
     subTaskDesc:"week 0ne to cover characteristics of living things",
      subDate:"27 May",
      completed:false,
    },
          {
      subTaskId:2,
      subTaskDesc:"Week two to cover plant and it characteristics",
      subDate:"29 june",
      completed:false
    },
    ]},
     {taskId:2,
     taskDate:"3 June",
     taskName:"English",
     taskDesc:"complete English first time note",
     completed:true,
     important:false,
     priority:"high",
     subTasks:[
      {
     subTaskId:1,
     subTaskDesc:"week 0ne to cover tenses",
      subDate:"27 April",
      completed:true,
    },
          {
      subTaskId:2,
      subTaskDesc:"week two to cover vocalbulary",
      subDate:"30 July",
      completed:false
    },
    ]},
    ],
  },
    {
    id:2,
    title: "personal",
    color: "rgba(200, 100, 0, 0.7)",
    icon: "FaShoppingCart",
    tasks:[
     {taskId:1,
     taskDate:"27 May",
     taskName:"Exercise",
     taskDesc:"Complete the basic training",
     completed:false,
     important:true,
     priority:"high",
     subTasks:[
      {
     subTaskId:1,
     subTaskDesc:"finish squat",
      subDate:"27 May",
      completed:true,
    },
          {
      subTaskId:2,
      subTaskDesc:"muscle up push up 1099",
      completed:false
    },
    ]},
    ],
  },
  
];


export default Data;