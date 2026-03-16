"use client";

import { useState, useEffect } from "react";
import {
    Users,
    Search,
    Filter,
    Shield,
    Calendar,
    CheckCircle2,
    Trash2,
    Edit2,
    X,
    User,
    Mail,
    Phone,
    Lock
} from "lucide-react";

export default function UsersPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [userData, setUserData] = useState<any[]>([]);
    const [stats, setStats] = useState({ total: 0, active: 0, admins: 0 });
    const [loading, setLoading] = useState(true);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editUserId, setEditUserId] = useState<number | null>(null);
    const [formData, setFormData] = useState({
        UserName: "",
        EmailAddress: "",
        MobileNo: "",
        Password: "",
        Role: "User"
    });
    const [formLoading, setFormLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/admin/users');
            if (res.ok) {
                const data = await res.json();
                setUserData(data.users || []);
                setStats(data.stats || { total: 0, active: 0, admins: 0 });
            }
        } catch (error) {
            console.error("Failed to fetch users", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const filteredUsers = userData.filter((user) => 
        user.UserName.toLowerCase().includes(searchTerm.toLowerCase()) || 
        user.EmailAddress.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSaveUser = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setFormLoading(true);

        try {
            const url = "/api/admin/users";
            const method = editUserId ? "PUT" : "POST";
            const payload = editUserId ? { ...formData, UserID: editUserId } : formData;

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                setIsModalOpen(false);
                setFormData({
                    UserName: "",
                    EmailAddress: "",
                    MobileNo: "",
                    Password: "",
                    Role: "User"
                });
                fetchUsers(); // Refresh the list
            } else {
                const data = await res.json();
                setError(data.message || `Failed to ${editUserId ? 'update' : 'create'} user`);
            }
        } catch (err) {
            setError("Something went wrong");
        } finally {
            setFormLoading(false);
        }
    };

    const handleEditClick = (user: any) => {
        setEditUserId(user.UserID);
        setFormData({
            UserName: user.UserName,
            EmailAddress: user.EmailAddress,
            MobileNo: user.MobileNo || "",
            Password: "", // Intentionally blank for security unless updating
            Role: user.Role
        });
        setIsModalOpen(true);
    };

    const handleDeleteClick = async (id: number) => {
        if (!confirm("Are you sure you want to delete this user? This cannot be undone.")) return;
        try {
            const res = await fetch(`/api/admin/users?id=${id}`, { method: "DELETE" });
            if (res.ok) {
                fetchUsers();
            } else {
                alert("Failed to delete user.");
            }
        } catch {
            alert("Error deleting user.");
        }
    };

    const handleAddNewClick = () => {
        setEditUserId(null);
        setFormData({
            UserName: "",
            EmailAddress: "",
            MobileNo: "",
            Password: "",
            Role: "User"
        });
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">User Management</h1>
                    <p className="text-zinc-400 mt-1">Manage system access and user roles</p>
                </div>
                <button 
                    onClick={handleAddNewClick}
                    className="px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20 flex items-center gap-2"
                >
                    <Users className="w-4 h-4" />
                    Add New User
                </button>
            </div>

            <div className="grid gap-6 md:grid-cols-3 mb-8">
                {[
                    { label: "Total Users", value: stats.total, icon: Users, color: "text-blue-400", bg: "bg-blue-500/10" },
                    { label: "Active Users", value: stats.active, icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/10" },
                    { label: "Admins", value: stats.admins, icon: Shield, color: "text-purple-400", bg: "bg-purple-500/10" },
                ].map((stat, i) => (
                    <div key={i} className="bg-zinc-900/50 border border-white/5 p-4 rounded-2xl flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-zinc-400">{stat.label}</p>
                            <p className="text-2xl font-bold text-white leading-none mt-1">{loading ? "..." : stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-zinc-900/50 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-xl">
                <div className="p-4 border-b border-white/5 flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full sm:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input
                            type="text"
                            placeholder="Search users..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-black/20 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-black/20 border border-white/10 rounded-xl text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                        <Filter className="w-4 h-4" />
                        Filter
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-zinc-400">
                        <thead className="bg-white/5 text-zinc-200 uppercase tracking-wider text-xs font-semibold">
                            <tr>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Joined</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="py-8 text-center text-zinc-500">Loading actual users...</td>
                                </tr>
                            ) : filteredUsers.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="py-8 text-center text-zinc-500">No users matched.</td>
                                </tr>
                            ) : (
                                filteredUsers.map((user) => (
                                    <tr key={user.UserID} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold bg-gradient-to-br from-blue-500 to-purple-600`}>
                                                    {user.UserName.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <div className="font-medium text-white">{user.UserName}</div>
                                                    <div className="text-xs text-zinc-500">{user.EmailAddress}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <Shield className="w-4 h-4 text-zinc-600" />
                                                {user.Role}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                                Active
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4 text-zinc-600" />
                                                {new Date(user.Created).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => handleEditClick(user)} className="p-2 hover:bg-blue-500/10 hover:text-blue-400 rounded-lg transition-colors">
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button onClick={() => handleDeleteClick(user.UserID)} className="p-2 hover:bg-red-500/10 hover:text-red-400 rounded-lg transition-colors">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
                        <div className="flex items-center justify-between p-6 border-b border-white/5">
                            <h2 className="text-xl font-bold text-white">Create New User</h2>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-6">
                            {error && (
                                <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                                    {error}
                                </div>
                            )}
                            <form onSubmit={handleSaveUser} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1.5">Full Name *</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                                        <input
                                            type="text"
                                            name="UserName"
                                            required
                                            value={formData.UserName}
                                            onChange={handleChange}
                                            className="w-full bg-zinc-900/50 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1.5">Email Address *</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                                        <input
                                            type="email"
                                            name="EmailAddress"
                                            required
                                            value={formData.EmailAddress}
                                            onChange={handleChange}
                                            className="w-full bg-zinc-900/50 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1.5">Mobile Number (Optional)</label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                                        <input
                                            type="text"
                                            name="MobileNo"
                                            value={formData.MobileNo}
                                            onChange={handleChange}
                                            className="w-full bg-zinc-900/50 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                            placeholder="+1 234 567 8900"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1.5">
                                        Password {editUserId ? "(Leave empty to keep current)" : "*"}
                                    </label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                                        <input
                                            type="password"
                                            name="Password"
                                            required={!editUserId} // Only required when creating a new user
                                            value={formData.Password}
                                            onChange={handleChange}
                                            className="w-full bg-zinc-900/50 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1.5">Role *</label>
                                    <select
                                        name="Role"
                                        value={formData.Role}
                                        onChange={handleChange}
                                        className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none"
                                    >
                                        <option value="User">User</option>
                                        <option value="Admin">Admin</option>
                                    </select>
                                </div>

                                <div className="pt-4 flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium transition-colors border border-white/10"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={formLoading}
                                        className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors shadow-lg shadow-blue-500/20 disabled:opacity-50"
                                    >
                                        {formLoading ? "Saving..." : editUserId ? "Save Changes" : "Create User"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
