
import { Outlet, Navigate } from 'react-router'
import Sidebar from './Sidebar'

function DashboardLayout() {
    const token = localStorage.getItem('token')

    if (!token) {
        return <Navigate to="/login" replace />
    }

    return (
        <div className="flex min-h-screen bg-slate-100">
            <Sidebar />

            <main className="flex-1">
                <Outlet />
            </main>
        </div>
    )
}

export default DashboardLayout
