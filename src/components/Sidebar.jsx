
import { NavLink } from 'react-router'

function Sidebar() {
    const linkStyles = ({ isActive }) =>
        `block p-3 rounded-lg transition ${
            isActive
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
        }`

    return (
        <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
            <h1 className="text-2xl font-bold mb-10">
                TaskFlow
            </h1>

            <nav className="space-y-3">
                <NavLink to="/dashboard" className={linkStyles}>
                    Dashboard
                </NavLink>

                <NavLink to="/tasks" className={linkStyles}>
                    My Tasks
                </NavLink>

                <NavLink to="/completed" className={linkStyles}>
                    Completed
                </NavLink>

                <NavLink to="/settings" className={linkStyles}>
                    Settings
                </NavLink>
            </nav>
        </aside>
    )
}

export default Sidebar
