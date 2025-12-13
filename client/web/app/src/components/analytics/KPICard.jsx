export default function KPICard({ KPI_name, KPI_figure }) {
    return (
        <div className="rounded-lg border bg-white p-3 text-center">
            <p className="text-xs text-gray-500">{KPI_name}</p>
            <p className="text-xl font-semibold">{KPI_figure}</p>
        </div>
    )
}