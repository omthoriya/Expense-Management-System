export default function SettingsPage() {
    return (
        <div className="max-w-4xl space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white">Settings</h1>
                <p className="text-zinc-400 mt-2">Manage your account and preferences.</p>
            </div>

            <div className="bg-zinc-900/50 rounded-xl border border-white/10 shadow-sm divide-y divide-white/10 backdrop-blur-md">
                {/* Profile Section */}
                <div className="p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Profile Information</h3>
                    <div className="flex items-center gap-6 mb-6">
                        <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center text-2xl">
                            👤
                        </div>
                        <button className="px-4 py-2 text-sm font-medium border border-white/10 rounded-lg hover:bg-white/5 bg-transparent text-white">
                            Change Avatar
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-zinc-300">Full Name</label>
                            <input type="text" className="w-full px-3 py-2 border border-white/10 rounded-lg bg-white/5 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50" defaultValue="John Doe" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-zinc-300">Email</label>
                            <input type="email" className="w-full px-3 py-2 border border-white/10 rounded-lg bg-white/5 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50" defaultValue="john@example.com" />
                        </div>
                    </div>
                </div>

                {/* Preferences */}
                <div className="p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Preferences</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-white">Dark Mode</p>
                                <p className="text-sm text-zinc-500">Toggle dark mode theme</p>
                            </div>
                            <button className="w-11 h-6 bg-zinc-200 dark:bg-zinc-700 rounded-full relative">
                                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                            </button>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-white">Email Notifications</p>
                                <p className="text-sm text-zinc-500">Receive weekly expense summaries</p>
                            </div>
                            <button className="w-11 h-6 bg-[#83eb85] rounded-full relative">
                                <span className="absolute right-1 top-1 w-4 h-4 bg-zinc-900 rounded-full shadow-sm" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
