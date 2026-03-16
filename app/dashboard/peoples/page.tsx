"use client";

import { useEffect, useState } from "react";
import { Trash2, Edit2, X, UserCheck, Plus, Mail, Phone } from "lucide-react";

export default function PeoplesPage() {
    const [peoples, setPeoples] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<number | null>(null);

    // Form state
    const [formData, setFormData] = useState({
        PeopleName: "",
        Email: "",
        MobileNo: "",
        PeopleCode: "",
        Password: "", // Only used for new or manually updating
        Description: "",
        IsActive: true
    });
    const [processing, setProcessing] = useState(false);

    const fetchPeoples = async () => {
        setLoading(true);
        try {
            const userStr = localStorage.getItem("user");
            if (!userStr) return;
            const user = JSON.parse(userStr);

            const res = await fetch(`/api/peoples?userId=${user.UserID}`);
            if (res.ok) {
                const data = await res.json();
                setPeoples(data.peoples);
            }
        } catch (error) {
            console.error("Error fetching peoples", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPeoples();
    }, []);

    const handleOpenAddModal = () => {
        setIsEditing(false);
        setEditId(null);
        setFormData({
            PeopleName: "",
            Email: "",
            MobileNo: "",
            PeopleCode: "",
            Password: "123", // Default mock password
            Description: "",
            IsActive: true
        });
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (person: any) => {
        setIsEditing(true);
        setEditId(person.PeopleID);

        setFormData({
            PeopleName: person.PeopleName,
            Email: person.Email,
            MobileNo: person.MobileNo,
            PeopleCode: person.PeopleCode || "",
            Password: "", // Leave empty so backend keeps existing if blank
            Description: person.Description || "",
            IsActive: person.IsActive
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this person? (It will fail if they have associated transactions)")) return;

        try {
            const userStr = localStorage.getItem("user");
            if (!userStr) return;
            const user = JSON.parse(userStr);

            const res = await fetch(`/api/peoples?id=${id}&userId=${user.UserID}`, {
                method: "DELETE"
            });

            if (res.ok) {
                fetchPeoples();
            } else {
                const data = await res.json();
                alert(data.message || "Failed to delete");
            }
        } catch (error) {
            console.error("Error deleting", error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);

        try {
            const userStr = localStorage.getItem("user");
            if (!userStr) return;
            const user = JSON.parse(userStr);

            const payload = {
                ...formData,
                UserID: user.UserID,
            };

            let url = "/api/peoples";
            let method = "POST";

            if (isEditing) {
                method = "PUT";
                (payload as any).PeopleID = editId;
            }

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                setIsModalOpen(false);
                fetchPeoples();
            } else {
                const d = await res.json();
                alert(d.message || "Something went wrong!");
            }
        } catch (error) {
            console.error("Submit error", error);
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="space-y-6 relative">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
                        <UserCheck className="w-8 h-8 text-sky-400" />
                        Peoples
                    </h1>
                    <p className="text-zinc-400 mt-2">Manage contacts and collaborations.</p>
                </div>
                <button
                    onClick={handleOpenAddModal}
                    className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-lg font-medium hover:bg-sky-600 transition-colors shadow-lg shadow-sky-500/20"
                >
                    <Plus className="w-5 h-5" />
                    Add Person
                </button>
            </div>

            {/* List */}
            <div className="bg-zinc-900/50 rounded-xl border border-white/10 shadow-sm overflow-hidden backdrop-blur-md">
                <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/10 bg-white/5 text-xs font-semibold text-zinc-400 uppercase tracking-wider hidden md:grid">
                    <div className="col-span-4">Name</div>
                    <div className="col-span-3">Contact Details</div>
                    <div className="col-span-2">Code/Note</div>
                    <div className="col-span-2 text-center">Status</div>
                    <div className="col-span-1 text-right">Actions</div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center p-12 text-zinc-500">
                        <div className="w-8 h-8 border-2 border-sky-500/20 border-t-sky-500 rounded-full animate-spin mb-4"></div>
                        <p>Loading peoples...</p>
                    </div>
                ) : peoples.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-12 text-zinc-500">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                            <UserCheck className="w-8 h-8 opacity-50" />
                        </div>
                        <p className="text-lg font-medium text-white mb-1">No peoples found</p>
                        <p className="text-sm">Add people to associate them with transactions.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-white/10">
                        {peoples.map((person) => (
                            <div key={person.PeopleID} className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 items-center hover:bg-white/5 transition-colors">
                                <div className="md:col-span-4 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-sky-500/10 text-sky-400 flex items-center justify-center border border-sky-500/20 shrink-0 font-bold uppercase text-lg">
                                        {person.PeopleName.slice(0, 1)}
                                    </div>
                                    <span className="font-bold text-zinc-100">{person.PeopleName}</span>
                                </div>
                                <div className="md:col-span-3 text-sm text-zinc-400 flex flex-col gap-1 truncate pr-4">
                                    <div className="flex items-center gap-1.5 hover:text-white transition-colors">
                                        <Mail className="w-3 h-3 text-zinc-500" />
                                        <span className="truncate">{person.Email}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 hover:text-white transition-colors">
                                        <Phone className="w-3 h-3 text-zinc-500" />
                                        <span>{person.MobileNo}</span>
                                    </div>
                                </div>
                                <div className="md:col-span-2 text-xs text-zinc-400 flex flex-col gap-1 truncate pr-4">
                                    {person.PeopleCode && (
                                        <span className="font-mono bg-white/5 px-2 py-0.5 rounded-md text-zinc-300 inline-block w-fit mb-1 border border-white/5">
                                            {person.PeopleCode}
                                        </span>
                                    )}
                                    <span className="truncate" title={person.Description}>{person.Description || "—"}</span>
                                </div>
                                <div className="md:col-span-2 flex justify-center">
                                    {person.IsActive ? (
                                        <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md text-xs font-medium">Active</span>
                                    ) : (
                                        <span className="px-2 py-1 bg-zinc-500/10 text-zinc-400 border border-zinc-500/20 rounded-md text-xs font-medium">Inactive</span>
                                    )}
                                </div>
                                <div className="md:col-span-1 flex items-center justify-end gap-2 mt-4 md:mt-0">
                                    <button
                                        onClick={() => handleOpenEditModal(person)}
                                        className="p-2 bg-white/5 hover:bg-sky-500/20 hover:text-sky-400 rounded-lg text-zinc-400 transition-colors"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(person.PeopleID)}
                                        className="p-2 bg-white/5 hover:bg-red-500/20 hover:text-red-400 rounded-lg text-zinc-400 transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-black/60 backdrop-blur-sm p-4">
                    <div className="relative w-full max-w-md bg-zinc-950 border border-white/10 rounded-2xl shadow-2xl">
                        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-sky-500/5 rounded-t-2xl">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <UserCheck className="w-5 h-5 text-sky-400" />
                                {isEditing ? "Edit Person" : "Add Person"}
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-zinc-400 hover:text-white transition-colors p-1"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-6">
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Full Name <span className="text-red-500">*</span></label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.PeopleName}
                                        onChange={(e) => setFormData({ ...formData, PeopleName: e.target.value })}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all"
                                        placeholder="e.g. John Doe"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-1">Email <span className="text-red-500">*</span></label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.Email}
                                            onChange={(e) => setFormData({ ...formData, Email: e.target.value })}
                                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-sky-500 transition-colors text-sm"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-1">Mobile No <span className="text-red-500">*</span></label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.MobileNo}
                                            onChange={(e) => setFormData({ ...formData, MobileNo: e.target.value })}
                                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-sky-500 transition-colors text-sm"
                                            placeholder="+1 234 567 8900"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-1">Code (Optional)</label>
                                        <input
                                            type="text"
                                            value={formData.PeopleCode}
                                            onChange={(e) => setFormData({ ...formData, PeopleCode: e.target.value })}
                                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-sky-500 transition-colors text-sm uppercase"
                                            placeholder="EMP-001"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-1">Password</label>
                                        <input
                                            type="password"
                                            value={formData.Password}
                                            onChange={(e) => setFormData({ ...formData, Password: e.target.value })}
                                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-sky-500 transition-colors text-sm"
                                            placeholder={isEditing ? "(Leave blank to keep)" : "Default: 123"}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Note (Optional)</label>
                                    <input
                                        type="text"
                                        value={formData.Description}
                                        onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-sky-500 transition-colors text-sm"
                                        placeholder="Brief description..."
                                    />
                                </div>

                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 mt-2 flex items-center justify-between">
                                    <label className="text-sm font-medium text-zinc-300">Active Status</label>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={formData.IsActive}
                                            onChange={(e) => setFormData({ ...formData, IsActive: e.target.checked })}
                                        />
                                        <div className="w-11 h-6 bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                                        <span className="ml-3 text-sm font-medium text-zinc-400">{formData.IsActive ? "Active" : "Disabled"}</span>
                                    </label>
                                </div>

                                <div className="mt-8 flex justify-end gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="px-5 py-2.5 rounded-xl font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="px-6 py-2.5 bg-sky-500 text-white rounded-xl font-bold hover:bg-sky-600 transition-colors disabled:opacity-50 shadow-lg shadow-sky-500/20"
                                    >
                                        {processing ? "Saving..." : "Save Person"}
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
