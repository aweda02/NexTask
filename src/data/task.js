// import { RiCalendarTodoFill } from "react-icons/ri";
import { FaRocket } from "react-icons/fa";

const Data = [
 // {
 //  id: 1,
 //  title: "Getting Started",
 //  color: "rgba(70, 10, 120, 0.7)",
 //  icon: "FaRocket",
 //  tasks: [
 //   {
 //    taskId: 1,
 //    taskDate: "14 August",
 //    taskName: "Click Me",
 //    taskDesc: "Complete the basic science teaching",
 //    completed: false,
 //    important: true,
 //    priority: "medium",
 //    subTasks: [
 //     {
 //      subTaskId: 1,
 //      subTaskDesc: "week 0ne to cover characteristics of living things",
 //      subDate: "27 May",
 //      completed: false
 //     },
 //     {
 //      subTaskId: 2,
 //      subTaskDesc: "Week two to cover plant and it characteristics",
 //      subDate: "29 june",
 //      completed: false
 //     }
 //    ]
 //   },
 //   {
 //    taskId: 2,
 //    taskDate: "3 June",
 //    taskName: "English",
 //    taskDesc: "complete English first time note",
 //    completed: true,
 //    important: false,
 //    priority: "high",
 //    subTasks: [
 //     {
 //      subTaskId: 1,
 //      subTaskDesc: "week 0ne to cover tenses",
 //      subDate: "27 April",
 //      completed: true
 //     },
 //     {
 //      subTaskId: 2,
 //      subTaskDesc: "week two to cover vocalbulary",
 //      subDate: "30 July",
 //      completed: false
 //     }
 //    ]
 //   }
 //  ]
 // },

 {
  id: 1,
  title: "Get Started",
  color: "rgba(200, 100, 0, 0.7)",
  icon: "FaRocket",
  tasks: [
   {
    taskId: 1,
    taskDate: "16 Aug",
    taskName: "Create your first task",
    taskDesc: "Learn how to create and organize tasks in NexTask.",
    completed: false,
    important: true,
    priority: "high",
    subTasks: [
     {
      subTaskId: 1,
      subTaskDesc: "Click the Add Task button",
      subDate: "16 Aug",
      completed: false
     },
     {
      subTaskId: 2,
      subTaskDesc: "Give your task a clear name",
      completed: false,
      subDate: "16 Aug"
     },
     {
      subTaskId: 3,
      subTaskDesc: "Add a description and due date",
      completed: false,
      subDate: "16 Aug"
     }
    ]
   },

   {
    taskId: 2,
    taskDate: "16 Aug",
    taskName: "Organize your tasks",
    taskDesc:
     "Use lists, priorities, and important tasks to keep everything organized.",
    completed: false,
    important: false,
    priority: "medium",
    subTasks: [
     {
      subTaskId: 4,
      subTaskDesc: "Create a list for your tasks",
      completed: false,
      subDate: "16 Aug"
     },
     {
      subTaskId: 5,
      subTaskDesc: "Set a priority for a task",
      completed: false,
      subDate: "16 Aug"
     },
     {
      subTaskId: 6,
      subTaskDesc: "Mark an important task with the star",
      completed: false,
      subDate: "16 Aug"
     }
    ]
   },

   {
    taskId: 3,
    taskDate: "16 Aug",
    taskName: "Use subtasks",
    taskDesc:
     "Break large tasks into smaller steps that are easier to complete.",
    completed: false,
    important: false,
    priority: "medium",
    subTasks: [
     {
      subTaskId: 7,
      subTaskDesc: "Open one of your tasks",
      completed: false,
      subDate: "16 Aug"
     },
     {
      subTaskId: 8,
      subTaskDesc: "Add a subtask",
      completed: false,
      subDate: "16 Aug"
     },
     {
      subTaskId: 9,
      subTaskDesc: "Complete each subtask as you progress",
      completed: false,
      subDate: "16 Aug"
     }
    ]
   },

   {
    taskId: 4,
    taskDate: "16 Aug",
    taskName: "Track your progress",
    taskDesc: "See how much of your work you've completed using task progress.",
    completed: false,
    important: false,
    priority: "low",
    subTasks: [
     {
      subTaskId: 10,
      subTaskDesc: "Complete a task",
      completed: false,
      subDate: "16 Aug"
     },
     {
      subTaskId: 11,
      subTaskDesc: "Complete all subtasks",
      completed: false,
      subDate: "16 Aug"
     },
     {
      subTaskId: 12,
      subTaskDesc: "Check your progress percentage",
      completed: false,
      subDate: "16 Aug"
     }
    ]
   },

   {
    taskId: 5,
    taskDate: "16 Aug",
    taskName: "You're ready!",
    taskDesc:
     "You now know the basics of NexTask. Start creating tasks and getting things done.",
    completed: false,
    important: true,
    priority: "high",
    subTasks: [
     {
      subTaskId: 13,
      subTaskDesc: "Create your first real task",
      completed: false,
      subDate: "16 Aug"
     },
     {
      subTaskId: 14,
      subTaskDesc: "Set a priority",
      completed: false,
      subDate: "16 Aug"
     },
     {
      subTaskId: 15,
      subTaskDesc: "Start working",
      completed: false,
      subDate: "16 Aug"
     }
    ]
   }
  ]
 }
];

export default Data;
