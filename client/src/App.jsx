
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";

function Dashboard() {
  return <h1 className="text-3xl font-bold">Dashboard</h1>;
}

function Tasks() {
  return <h1 className="text-3xl font-bold">My Tasks</h1>;
}

function Projects() {
  return <h1 className="text-3xl font-bold">Projects</h1>;
}

function Calendar() {
  return <h1 className="text-3xl font-bold">Calendar</h1>;
}
function Settings() {
  return <h1 className="text-3xl font-bold">Settings</h1>;
}

function HelpAndSupport() {
  return <h1 className="text-3xl font-bold">Help & Support</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-100">

        <Sidebar />

        <main className="flex-1 p-8">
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
            <Route path="/help" element={<HelpAndSupport/> }/>

          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
