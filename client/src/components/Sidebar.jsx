
import { NavLink } from "react-router-dom";
import { navigation } from "../data/navigation";

function Sidebar() {
  return (
    <aside className="bg-slate-900 text-white w-64 h-screen p-5 flex flex-col">

      {/* Logo */}
      <h2 className="text-2xl font-bold mb-10">
        TaskFlow
      </h2>

      {/* Workspace */}
      <p className="text-xs text-slate-400 font-semibold mb-4">
        WORKSPACE
      </p>

      {/* Navigation */}
      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-slate-700 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="mt-auto border-t border-slate-700 pt-5">

        <div className="flex items-center gap-3 mb-4">
          <div className="bg-slate-700 rounded-full w-10 h-10 flex items-center justify-center">
            RR
          </div>

          <div>
            <p className="text-sm font-semibold">Rajat</p>
            <p className="text-xs text-slate-400">Free Account</p>
          </div>
        </div>

        <button className="text-slate-400 hover:text-white text-sm">
          Log out
        </button>

      </div>
    </aside>
  );
}

export default Sidebar;
