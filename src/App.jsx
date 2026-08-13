import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { SidebarProvider } from "./context/SidebarContext.jsx";
import { FloatingButtonProvider } from "./context/FloatingButtonContext.jsx";
import { TaskProvider } from "./context/TaskContext.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Today from "./pages/Today.jsx";
import Upcoming from "./pages/Upcoming.jsx";
import Mylists from "./pages/Mylists.jsx";
import More from "./pages/More.jsx";
import ListDetails from "./pages/ListDetails.jsx";
import Statistics from "./pages/Statistics.jsx";
import AddTask from "./pages/AddTask.jsx";
import EditTask from "./pages/EditTask.jsx";
import TaskDetails from "./pages/TaskDetails.jsx";
import Applayout from "./layout/Applayout.jsx";
import { Alert, DeleteModal } from "./components/FloatingButton";

function App() {
    return (
        <>
            <TaskProvider>
                <SidebarProvider>
                    <FloatingButtonProvider>
                        <Applayout>
                            <Router>
                                <ScrollToTop />
                                <Routes>
                                    <Route path="/" element={<Dashboard />} />
                                    <Route path="/today" element={<Today />} />
                                    <Route
                                        path="/upcoming"
                                        element={<Upcoming />}
                                    />
                                    <Route path="/more" element={<More />} />
                                    <Route
                                        path="/mylists"
                                        element={<Mylists />}
                                    />
                                    <Route
                                        path="/ListDetails/:id"
                                        element={<ListDetails />}
                                    />
                                    <Route
                                        path="/Statistics/:id"
                                        element={<Statistics />}
                                    />
                                    <Route
                                        path="/addtask/:type/:id?/:taskId?"
                                        element={<AddTask />}
                                    />
                                    <Route
                                        path="/edittask/:type/:id?/:taskId?/:subId?"
                                        element={<EditTask />}
                                    />
                                    <Route
                                        path="/taskdetails/:id/:subId"
                                        element={<TaskDetails />}
                                    />
                                </Routes>
                            </Router>
                        </Applayout>
                    </FloatingButtonProvider>
                </SidebarProvider>
            </TaskProvider>
        </>
    );
}
export default App;
