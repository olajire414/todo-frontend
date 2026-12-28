
import { useState } from 'react'

function TodoCard({ title, description }) {
    const [status, setStatus] = useState('Pending')

    return (
        <div className="border rounded-xl p-4 mb-4 shadow-sm">
            <h3 className="text-lg font-bold">{title}</h3>

            <p className="text-gray-600">{description}</p>

            <span
                className={`inline-block mt-3 px-3 py-1 rounded-full text-sm font-medium ${
                    status === 'Completed'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-orange-100 text-orange-700'
                }`}
            >
        {status}
      </span>

            <div className="mt-3">
                <button
                    onClick={() => setStatus('Completed')}
                    disabled={status === 'Completed'}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
                >
                    {status === 'Completed' ? 'Task Completed' : 'Complete Task'}
                </button>
            </div>
        </div>
    )
}

export default TodoCard
