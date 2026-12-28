
function StatCard({ title, value, color }) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <p className="text-slate-500 font-medium">
                {title}
            </p>

            <h2 className={`text-3xl font-bold mt-3 ${color}`}>
                {value}
            </h2>
        </div>
    )
}

export default StatCard
