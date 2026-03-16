export default function AnalyticsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Analytics</h1>
                <p className="text-zinc-500 dark:text-zinc-400 mt-2">Visual insights into your spending habits.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Chart Placeholder 1 */}
                <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm min-h-[300px] flex flex-col">
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-6">Spending over time</h3>
                    <div className="flex-1 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg flex items-center justify-center text-zinc-400 text-sm border-2 border-dashed border-zinc-200 dark:border-zinc-700">
                        Line Chart Placeholder
                    </div>
                </div>

                {/* Chart Placeholder 2 */}
                <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm min-h-[300px] flex flex-col">
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-6">Category Breakdown</h3>
                    <div className="flex-1 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg flex items-center justify-center text-zinc-400 text-sm border-2 border-dashed border-zinc-200 dark:border-zinc-700">
                        Pie Chart Placeholder
                    </div>
                </div>
            </div>
        </div>
    );
}
