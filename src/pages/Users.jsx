import { useEffect, useState } from 'react'
import {
    getUsers,
    getAdminStats,
    getAdminUserDetails
} from '../services/todoApi'

function Users() {
    const [users, setUsers] = useState([])
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [searchTerm, setSearchTerm] = useState('')
    const [roleFilter, setRoleFilter] = useState('ALL')

    const [selectedUser, setSelectedUser] = useState(null)
    const [detailsLoading, setDetailsLoading] = useState(false)
    const [detailsError, setDetailsError] = useState('')

    useEffect(() => {
        async function fetchData() {
            try {
                const [usersData, statsData] = await Promise.all([
                    getUsers(),
                    getAdminStats()
                ])

                setUsers(usersData)
                setStats(statsData)

            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    async function handleViewUser(userId) {
        setDetailsLoading(true)
        setDetailsError('')
        setSelectedUser(null)

        try {
            const data = await getAdminUserDetails(userId)
            setSelectedUser(data)
        } catch (error) {
            setDetailsError(error.message)
        } finally {
            setDetailsLoading(false)
        }
    }

    const filteredUsers = users.filter(user => {
        const matchesSearch =
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesRole =
            roleFilter === 'ALL' || user.role === roleFilter

        return matchesSearch && matchesRole
    })

    if (loading) {
        return (
            <div className="p-8 text-slate-600">
                Loading admin dashboard...
            </div>
        )
    }

    if (error) {
        return (
            <div className="p-8 text-red-600">
                {error}
            </div>
        )
    }

    const statCards = [
        {
            title: 'Total Users',
            value: stats.totalUsers,
            color: 'text-indigo-600',
            background: 'bg-indigo-50'
        },
        {
            title: 'Administrators',
            value: stats.totalAdmins,
            color: 'text-purple-600',
            background: 'bg-purple-50'
        },
        {
            title: 'Regular Users',
            value: stats.totalRegularUsers,
            color: 'text-blue-600',
            background: 'bg-blue-50'
        },
        {
            title: 'Total Tasks',
            value: stats.totalTasks,
            color: 'text-emerald-600',
            background: 'bg-emerald-50'
        }
    ]

    return (
        <div className="p-8">

            {/* Page Heading */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">
                    User Management
                </h1>

                <p className="mt-2 text-slate-500">
                    Monitor registered users and platform activity.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {statCards.map(card => (
                    <div
                        key={card.title}
                        className="rounded-xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                        <div className={`mb-4 inline-flex rounded-lg p-3 ${card.background}`}>
                            <span className={`text-2xl font-bold ${card.color}`}>
                                #
                            </span>
                        </div>

                        <p className="text-sm text-slate-500">
                            {card.title}
                        </p>

                        <h2 className={`mt-2 text-3xl font-bold ${card.color}`}>
                            {card.value}
                        </h2>
                    </div>
                ))}

            </div>

            {/* Users Table */}
            <div className="overflow-hidden rounded-xl bg-white shadow-sm">

                {/* Search and Filter */}
                <div className="flex flex-col gap-4 border-b border-slate-200 p-6 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <h2 className="text-lg font-semibold text-slate-800">
                            All Users
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {filteredUsers.length} users found
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">

                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />

                        <select
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value)}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none focus:border-indigo-500"
                        >
                            <option value="ALL">All Roles</option>
                            <option value="ADMIN">Administrators</option>
                            <option value="USER">Regular Users</option>
                        </select>

                    </div>

                </div>

                {/* User Records */}
                {filteredUsers.length === 0 ? (
                    <p className="p-6 text-slate-500">
                        No users match your search.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">

                            <thead className="bg-slate-50 text-sm text-slate-500">
                            <tr>
                                <th className="p-4">User</th>
                                <th className="p-4">Email</th>
                                <th className="p-4">User ID</th>
                                <th className="p-4">Role</th>
                                <th className="p-4">Action</th>
                            </tr>
                            </thead>

                            <tbody>
                            {filteredUsers.map(user => (
                                <tr
                                    key={user.id}
                                    className="border-t border-slate-100 transition hover:bg-slate-50"
                                >
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={
                                                    user.profilePicture ||
                                                    'https://ui-avatars.com/api/?name=' +
                                                    encodeURIComponent(user.name)
                                                }
                                                alt={user.name}
                                                className="h-10 w-10 rounded-full object-cover"
                                            />

                                            <span className="font-medium text-slate-700">
                                                    {user.name}
                                                </span>
                                        </div>
                                    </td>

                                    <td className="p-4 text-slate-600">
                                        {user.email}
                                    </td>

                                    <td className="p-4 text-xs text-slate-500">
                                        {user.id}
                                    </td>

                                    <td className="p-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                    user.role === 'ADMIN'
                                                        ? 'bg-purple-100 text-purple-700'
                                                        : 'bg-slate-100 text-slate-600'
                                                }`}
                                            >
                                                {user.role || 'USER'}
                                            </span>
                                    </td>

                                    <td className="p-4">
                                        <button
                                            onClick={() => handleViewUser(user.id)}
                                            className="rounded-lg bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-100"
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>

                        </table>
                    </div>
                )}

            </div>

            {/* User Details Modal */}
            {(detailsLoading || detailsError || selectedUser) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

                    <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-800">
                                User Details
                            </h2>

                            <button
                                onClick={() => {
                                    setSelectedUser(null)
                                    setDetailsError('')
                                }}
                                className="text-2xl text-slate-400 hover:text-slate-700"
                            >
                                &times;
                            </button>
                        </div>

                        {detailsLoading ? (
                            <p className="py-8 text-center text-slate-500">
                                Loading user details...
                            </p>
                        ) : detailsError ? (
                            <p className="py-8 text-center text-red-600">
                                {detailsError}
                            </p>
                        ) : selectedUser && (
                            <>
                                <div className="mb-6 flex items-center gap-4">
                                    <img
                                        src={
                                            selectedUser.profilePicture ||
                                            'https://ui-avatars.com/api/?name=' +
                                            encodeURIComponent(selectedUser.name)
                                        }
                                        alt={selectedUser.name}
                                        className="h-16 w-16 rounded-full object-cover"
                                    />

                                    <div>
                                        <h3 className="text-lg font-bold text-slate-800">
                                            {selectedUser.name}
                                        </h3>

                                        <p className="text-sm text-slate-500">
                                            {selectedUser.email}
                                        </p>

                                        <span className="mt-2 inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
                                            {selectedUser.role}
                                        </span>
                                    </div>
                                </div>

                                <div className="mb-6 break-all rounded-lg bg-slate-50 p-3">
                                    <p className="text-xs text-slate-500">
                                        User ID
                                    </p>

                                    <p className="mt-1 text-sm text-slate-700">
                                        {selectedUser.id}
                                    </p>
                                </div>

                                <h3 className="mb-3 font-semibold text-slate-800">
                                    Task Statistics
                                </h3>

                                <div className="grid grid-cols-3 gap-3">

                                    <div className="rounded-xl bg-indigo-50 p-4 text-center">
                                        <p className="text-2xl font-bold text-indigo-600">
                                            {selectedUser.totalTasks}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            Total
                                        </p>
                                    </div>

                                    <div className="rounded-xl bg-emerald-50 p-4 text-center">
                                        <p className="text-2xl font-bold text-emerald-600">
                                            {selectedUser.completedTasks}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            Completed
                                        </p>
                                    </div>

                                    <div className="rounded-xl bg-amber-50 p-4 text-center">
                                        <p className="text-2xl font-bold text-amber-600">
                                            {selectedUser.pendingTasks}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            Pending
                                        </p>
                                    </div>

                                </div>
                            </>
                        )}

                    </div>
                </div>
            )}

        </div>
    )
}

export default Users