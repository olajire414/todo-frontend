import ConfirmDeleteModal from '../components/ConfirmDeleteModal'
import { useEffect, useState } from 'react'
import { getTodos,deleteTodo } from '../services/todoApi'
import EditTodoModal from '../components/EditTodoModal'

function Tasks() {
    const [todos, setTodos] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [selectedTodo, setSelectedTodo] = useState(null)
    const [todoToDelete, setTodoToDelete] = useState(null)
    const [deleting, setDeleting] = useState(false)

    useEffect(() => {
        async function fetchTodos() {
            try {
                const data = await getTodos()
                setTodos(data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchTodos()
    }, [])

    async function handleDelete() {
        setDeleting(true)

        try {
            await deleteTodo(todoToDelete.id)

            setTodos((currentTodos) =>
                currentTodos.filter(
                    (todo) => todo.id !== todoToDelete.id
                )
            )

            setTodoToDelete(null)
        } catch (err) {
            setError(err.message)
        } finally {
            setDeleting(false)
        }
    }



    if (loading) return <p className="p-8">Loading tasks...</p>
    if (error) return <p className="p-8 text-red-600">{error}</p>

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-slate-800">
                My Tasks
            </h1>

            <p className="text-slate-500 mt-2 mb-8">
                View and manage all your tasks.
            </p>

            {todos.map((todo) => (
                <div
                    key={todo.id}
                    className="bg-white rounded-xl p-6 shadow-sm mb-4"
                >
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-lg font-bold">{todo.title}</h2>

                            <p className="text-slate-500 mt-2">
                                {todo.description}
                            </p>
                            {todo.dueDate && (
                                <p className="text-sm text-slate-400 mt-2">
                                    Due date: {todo.dueDate}
                                </p>
                            )}


                            <span
                                className={`inline-block mt-3 px-3 py-1 rounded-full text-sm font-semibold ${
                                    todo.status === 'PENDING'
                                        ? 'bg-yellow-100 text-yellow-700'
                                        : todo.status === 'IN_PROGRESS'
                                            ? 'bg-blue-100 text-blue-700'
                                            : todo.status === 'COMPLETED'
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-slate-100 text-slate-700'
                                }`}
                            >
  {todo.status?.replace('_', ' ') || 'No status'}
</span>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setSelectedTodo(todo)}
                                className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 transition"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => setTodoToDelete(todo)}
                                className="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            ))}

            {selectedTodo && (
                <EditTodoModal
                    todo={selectedTodo}
                    onClose={() => setSelectedTodo(null)}
                    onUpdated={(updatedTodo) => {
                        setTodos((currentTodos) =>
                            currentTodos.map((todo) =>
                                todo.id === updatedTodo.id ? updatedTodo : todo
                            )
                        )
                    }}
                />
            )}

            {todoToDelete && (
                <ConfirmDeleteModal
                    onConfirm={handleDelete}
                    onCancel={() => setTodoToDelete(null)}
                    loading={deleting}
                />
            )}
        </div>
    )
}

export default Tasks
