
import { useState,useRef } from 'react'
import { createTodo } from '../services/todoApi'

function CreateTodoModal({ onClose, onCreated }) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        dueDate: '',
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const submittingRef = useRef(false)

    function handleChange(event) {
        const { name, value } = event.target

        setFormData({
            ...formData,
            [name]: value,
        })
    }

    async function handleSubmit(event) {
        event.preventDefault()

        // Prevent duplicate submissions
        if (submittingRef.current) return

        submittingRef.current = true

        setLoading(true)
        setError('')

        try {
            const newTodo = await createTodo({
                ...formData,
                status: 'PENDING',
            })

            onCreated(newTodo)
            onClose()

        } catch (err) {
            setError(err.message)
        } finally {
            submittingRef.current = false
            setLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white w-full max-w-lg rounded-2xl p-8 shadow-xl">

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-slate-800">
                        Create New Task
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-500 hover:text-red-500 text-2xl"
                    >
                        &times;
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block font-medium mb-2">
                            Task Title
                        </label>

                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            type="text"
                            required
                            placeholder="Enter task title"
                            className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block font-medium mb-2">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe your task"
                            rows="4"
                            className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block font-medium mb-2">
                            Due Date
                        </label>

                        <input
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleChange}
                            type="date"
                            className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {error && (
                        <p className="text-red-600 text-sm">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-blue-300 transition"
                    >
                        {loading ? 'Creating...' : 'Create Task'}
                    </button>

                </form>
            </div>
        </div>
    )
}

export default CreateTodoModal
