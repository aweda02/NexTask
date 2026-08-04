import {
  HashRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import {SidebarProvider} from './context/SidebarContext.jsx'
import ScrollToTop from "./components/ScrollToTop.jsx";
import Dashboard from './pages/Dashboard.jsx'
import Today from './pages/Today.jsx'
import Upcoming from './pages/Upcoming.jsx'
import Mylists from './pages/Mylists.jsx'
import More from './pages/More.jsx'
import ListDetails from './pages/ListDetails.jsx'
import Statistics from './pages/Statistics.jsx'
import AddTask from './pages/AddTask.jsx'
import TaskDetails from './pages/TaskDetails.jsx'
function App() {

 return <>
 <SidebarProvider>
<Router>
   <ScrollToTop/>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/today" element={<Today />} />
        <Route path="/upcoming" element={<Upcoming />} />
        <Route path="/more" element={<More />} />
         <Route path="/mylists" element={<Mylists/>} />
         <Route path="/ListDetails/:id" element={<ListDetails/>} />
         <Route path="/Statistics/:id" element={<Statistics/>} />
         <Route path="/addtask/:type/:id?/:taskId?" element={<AddTask/>} />
         <Route path="/taskdetails/:id/:subId" element={<TaskDetails/>} />
      </Routes>
    </Router>
    </SidebarProvider>
    </>
         
}
export default App