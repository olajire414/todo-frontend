
import { useEffect, useState } from 'react'
import { getTodos } from '../services/todoApi'
import StatCard from '../components/StatCard'
import CreateTodoModal from '../components/CreateTodoModal'

function Dashboard() {
    const [todos, setTodos] = useState([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)

    useEffect(() => {
        async function fetchTodos() {
            try {
                const data = await getTodos()
                setTodos(data)
            } catch (error) {
                console.error(error)
            } finally {
                setLoading(false)
            }
        }

        fetchTodos()
    }, [])

    const totalTasks = todos.length

    const pendingTasks = todos.filter(
        (todo) => todo.status === 'PENDING'
    ).length

    const completedTasks = todos.filter(
        (todo) => todo.status === 'COMPLETED'
    ).length

    return (
        <div className="p-8">

            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">
                        Dashboard
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Welcome back! Manage your productivity.
                    </p>
                </div>

                <button
                    onClick={() => setShowModal(true)}
                    className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                    + Create Task
                </button>
            </div>

            {loading ? (
                <p>Loading statistics...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard
                        title="Total Tasks"
                        value={totalTasks}
                        color="text-blue-600"
                    />

                    <StatCard
                        title="Pending Tasks"
                        value={pendingTasks}
                        color="text-orange-500"
                    />

                    <StatCard
                        title="Completed Tasks"
                        value={completedTasks}
                        color="text-green-600"
                    />
                </div>
            )}

            {showModal && (
                <CreateTodoModal
                    onClose={() => setShowModal(false)}
                    onCreated={(newTodo) => {
                        setTodos((currentTodos) => [
                            ...currentTodos,
                            newTodo,
                        ])
                    }}
                />
            )}

        </div>
    )
}

export default Dashboard
