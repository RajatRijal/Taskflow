
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/TaskList";
import Projects from "./pages/ProjectCard";
import Calendar from "./pages/Calender";
import Settings from "./pages/Settings";
import HelpAndSupport from "./pages/HelpAndSupport";
import StatCard from "./components/StatCard";






function App() {
  return (
   
<BrowserRouter>
  {/* Parent: horizontal layout */}
  <div className="flex min-h-screen bg-slate-100">

    {/* Left column */}
    <Sidebar />

    {/* Right column */}
    <div className="flex-1 min-w-0">

      {/* Top section */}
      <Header />
      <StatCard />

      {/* Bottom section */}
      <main className="p-8">
        <Routes>
          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/help" element={<HelpAndSupport />} />
        </Routes>
      </main>

    </div>
  </div>
</BrowserRouter>

  );
}

export default App;
