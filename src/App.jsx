import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./component/Pages/Home";
import AdminLogin from "./component/Admin/AdminLogin";
import DeveloperLogin from "./component/Developer/DeveloperLogin";
import Footer from "./component/Pages/Footer";

// developer
import DeveloperLayout from "./component/Developer/DeveloperLayout";
import DeveloperDashboard from "./component/Developer/DeveloperDashboard";
import DeveloperPanding from "./component/Developer/Panding";
import DeveloperProgress from "./component/Developer/Progress";
import DeveloperCompleted from "./component/Developer/Completed";

// admin
import AdminLayout from "./component/Admin/AdminLayout";
import AdminDashboard from "./component/Admin/AdminDashboard";
import AdminPendingTasks from "./component/Admin/AdminPendingTasks";
import AdminProgressTasks from "./component/Admin/ProgressTasks";
import AdminCompletedTasks from "./component/Admin/CompletedTasks";
import AdminAddDevelopers from "./component/Admin/AddDevelopers";
import AdminAllDevelopers from "./component/Admin/AllDevelopers";
import AdminAddTasks from "./component/Admin/AddTasks";
import AdminAllTask from "./component/Admin/AllTask";

import { TaskProvider } from "./component/Admin/TaskContext";

function App() {
  return (
    <>
      <TaskProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/adminlogin" element={<AdminLogin />} />
            <Route path="/developerlogin" element={<DeveloperLogin />} />

            <Route path="/developerdashboard" element={<DeveloperLayout />}>
              <Route index element={<DeveloperDashboard />} />
              <Route path="developer-pending-task" element={<DeveloperPanding />} />
              <Route path="developer-progress-task" element={<DeveloperProgress />} />
              <Route path="developer-completed-task" element={<DeveloperCompleted />} />
            </Route>

            <Route path="/admindashboard" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="admin-pending-task" element={<AdminPendingTasks />} />
              <Route path="admin-progress-task" element={<AdminProgressTasks />} />
              <Route path="admin-completed-task" element={<AdminCompletedTasks />} />
              <Route path="admin-add-developers" element={<AdminAddDevelopers />} />
              <Route path="admin-all-developers" element={<AdminAllDevelopers />} />
              <Route path="admin-add-tasks" element={<AdminAddTasks />} />
              <Route path="admin-all-tasks" element={<AdminAllTask />} />
            </Route>
          </Routes>
          <Footer />
        </BrowserRouter>
      </TaskProvider>
    </>
  );
}

export default App;
