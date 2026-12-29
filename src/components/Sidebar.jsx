import { NavLink, useNavigate } from 'react-router'

function Sidebar() {
    const navigate = useNavigate()

    const user = JSON.parse(localStorage.getItem('user') || '{}')

    function handleLogout() {
        localStorage.removeItem('token')
        localStorage.removeItem('user')

        navigate('/login', { replace: true })
    }

    const linkStyles = ({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
            isActive
                ? 'bg-indigo-600 text-white'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
        }`

    return (
        <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-slate-900 p-5">

            {/* Branding */}
            <div className="mb-10">
                <h1 className="text-2xl font-bold tracking-wide text-white">
                    TASKFLOW
                </h1>

                <p className="mt-1 text-xs text-slate-400">
                    Manage your productivity
                </p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-2">

                <NavLink to="/dashboard" className={linkStyles}>
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/tasks" className={linkStyles}>
                    <span>My Tasks</span>
                </NavLink>

                <NavLink to="/completed" className={linkStyles}>
                    <span>Completed</span>
                </NavLink>

                <NavLink to="/settings" className={linkStyles}>
                    <span>Settings</span>
                </NavLink>

                {/* ADMIN ONLY */}
                {user.role === 'ADMIN' && (
                    <NavLink to="/users" className={linkStyles}>
                        <span>Users</span>
                    </NavLink>
                )}

            </nav>

            {/* User role */}
            <div className="mb-4 rounded-lg bg-slate-800 p-3">
                <p className="text-sm font-medium text-white">
                    {user.name || 'TaskFlow User'}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                    {user.role || 'USER'}
                </p>
            </div>

            {/* Logout */}
            <button
                onClick={handleLogout}
                className="w-full rounded-lg px-4 py-3 text-left text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
            >
                Logout
            </button>

        </aside>
    )
}

export default Sidebar