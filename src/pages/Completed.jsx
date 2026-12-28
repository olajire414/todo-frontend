import { useEffect, useState } from 'react'
import { getTodos } from '../services/todoApi'

function Completed() {
    const [todos, setTodos] = useState([])
    const [loading, setLoading] = useState(true)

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

    const completedTodos = todos.filter(
        (todo) => todo.status === 'COMPLETED'
    )

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-slate-800">
                Completed Tasks
            </h1>

            <p className="text-slate-500 mt-2 mb-8">
                Tasks you have successfully completed.
            </p>

            {loading ? (
                <p>Loading completed tasks...</p>
            ) : completedTodos.length === 0 ? (
                <p className="text-slate-500">No completed tasks yet.</p>
            ) : (
                completedTodos.map((todo) => (
                    <div
                        key={todo.id}
                        className="bg-white rounded-xl p-6 shadow-sm mb-4"
                    >
                        <h2 className="text-lg font-bold">{todo.title}</h2>
                        <p className="text-slate-500 mt-2">{todo.description}</p>
                        <span className="inline-block mt-3 text-sm font-medium text-green-600">
              {todo.status}
            </span>
                    </div>
                ))
            )}
        </div>
    )
}

export default Completed