
function ConfirmDeleteModal({ onConfirm, onCancel, loading }) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white w-full max-w-md rounded-2xl p-8 shadow-xl text-center">

                <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-5 text-3xl">
                    !
                </div>

                <h2 className="text-2xl font-bold text-slate-800">
                    Delete Task?
                </h2>

                <p className="text-slate-500 mt-3 mb-8">
                    Are you sure you want to delete this task? This action cannot be undone.
                </p>

                <div className="flex gap-3">
                    <button
                        onClick={onCancel}
                        disabled={loading}
                        className="w-1/2 border border-slate-300 py-3 rounded-lg font-semibold hover:bg-slate-100 transition"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className="w-1/2 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 disabled:bg-red-300 transition"
                    >
                        {loading ? 'Deleting...' : 'Delete'}
                    </button>
                </div>

            </div>
        </div>
    )
}

export default ConfirmDeleteModal
