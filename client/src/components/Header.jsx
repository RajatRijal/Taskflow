import { Menu, Search, Bell, Plus } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full flex h-16 items-center justify-between  border-b border-slate-200 bg-white px-4 md:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Open menu"
          className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100"
        >
          <Menu size={20} />
        </button>
        <span className="text-lg font-semibold text-slate-900">Taskflow</span>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 rounded-lg border px-3 py-2 ">
          <Search size={18} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-40 bg-transparent text-sm outline-none"
          />
        </div>
        <button
          type="button"
          aria-label="Notifications"
          className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 "
        >
          <Bell size={20} />
        </button>
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg bg-slate-700 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          <span className="hidden sm:inline">New task</span>
        </button>
      </div>
    </header>
  );
}
