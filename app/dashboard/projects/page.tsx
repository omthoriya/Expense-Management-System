"use client";

import { useEffect, useState } from "react";
import { Trash2, Edit2, X, Briefcase, Plus, Calendar } from "lucide-react";

export default function ProjectsPage() {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<number | null>(null);

    // Form state
    const [formData, setFormData] = useState({
        ProjectName: "",
        ProjectDetail: "",
        ProjectStartDate: "",
        ProjectEndDate: "",
        IsActive: true
    });
    const [processing, setProcessing] = useState(false);

    const fetchProjects = async () => {
        setLoading(true);
        try {
            const userStr = localStorage.getItem("user");
            if (!userStr) return;
            const user = JSON.parse(userStr);

            const res = await fetch(`/api/projects?userId=${user.UserID}`);
            if (res.ok) {
                const data = await res.json();
                setProjects(data.projects);
            }
        } catch (error) {
            console.error("Error fetching projects", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const handleOpenAddModal = () => {
        setIsEditing(false);
        setEditId(null);
        setFormData({
            ProjectName: "",
            ProjectDetail: "",
            ProjectStartDate: new Date().toISOString().split('T')[0],
            ProjectEndDate: "",
            IsActive: true
        });
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (proj: any) => {
        setIsEditing(true);
        setEditId(proj.ProjectID);

        const startObj = proj.ProjectStartDate ? new Date(proj.ProjectStartDate) : null;
        const endObj = proj.ProjectEndDate ? new Date(proj.ProjectEndDate) : null;

        setFormData({
            ProjectName: proj.ProjectName,
            ProjectDetail: proj.ProjectDetail || "",
            ProjectStartDate: startObj && !isNaN(startObj.getTime()) ? startObj.toISOString().split('T')[0] : "",
            ProjectEndDate: endObj && !isNaN(endObj.getTime()) ? endObj.toISOString().split('T')[0] : "",
            IsActive: proj.IsActive
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this project? (It will fail if the project is used in existing transactions)")) return;

        try {
            const userStr = localStorage.getItem("user");
            if (!userStr) return;
            const user = JSON.parse(userStr);

            const res = await fetch(`/api/projects?id=${id}&userId=${user.UserID}`, {
                method: "DELETE"
            });

            if (res.ok) {
                fetchProjects();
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
                ProjectStartDate: formData.ProjectStartDate || null,
                ProjectEndDate: formData.ProjectEndDate || null,
            };

            let url = "/api/projects";
            let method = "POST";

            if (isEditing) {
                method = "PUT";
                (payload as any).ProjectID = editId;
            }

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                setIsModalOpen(false);
                fetchProjects();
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
                        <Briefcase className="w-8 h-8 text-amber-400" />
                        Projects
                    </h1>
                    <p className="text-zinc-400 mt-2">Manage your ongoing and past projects.</p>
                </div>
                <button
                    onClick={handleOpenAddModal}
                    className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-zinc-950 rounded-lg font-bold hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
                >
                    <Plus className="w-5 h-5" />
                    New Project
                </button>
            </div>

            {/* List */}
            <div className="bg-zinc-900/50 rounded-xl border border-white/10 shadow-sm overflow-hidden backdrop-blur-md">
                <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/10 bg-white/5 text-xs font-semibold text-zinc-400 uppercase tracking-wider hidden md:grid">
                    <div className="col-span-4">Project Name</div>
                    <div className="col-span-3">Description</div>
                    <div className="col-span-2">Timeline</div>
                    <div className="col-span-2 text-center">Status</div>
                    <div className="col-span-1 text-right">Actions</div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center p-12 text-zinc-500">
                        <div className="w-8 h-8 border-2 border-amber-500/20 border-t-amber-500 rounded-full animate-spin mb-4"></div>
                        <p>Loading projects...</p>
                    </div>
                ) : projects.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-12 text-zinc-500">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                            <Briefcase className="w-8 h-8 opacity-50" />
                        </div>
                        <p className="text-lg font-medium text-white mb-1">No projects found</p>
                        <p className="text-sm">Create your first project to track specific goals.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-white/10">
                        {projects.map((proj) => (
                            <div key={proj.ProjectID} className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 items-center hover:bg-white/5 transition-colors">
                                <div className="md:col-span-4 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20 shrink-0">
                                        <Briefcase className="w-5 h-5" />
                                    </div>
                                    <span className="font-bold text-zinc-100">{proj.ProjectName}</span>
                                </div>
                                <div className="md:col-span-3 text-sm text-zinc-400 truncate pr-4">
                                    {proj.ProjectDetail || "—"}
                                </div>
                                <div className="md:col-span-2 text-xs text-zinc-400 flex flex-col gap-1">
                                    {proj.ProjectStartDate && (
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3 text-zinc-500" />
                                            {new Date(proj.ProjectStartDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </div>
                                    )}
                                    {proj.ProjectEndDate && (
                                        <div className="flex items-center gap-1 text-zinc-500">
                                            <span className="text-[10px] uppercase font-bold text-zinc-600">to</span>
                                            {new Date(proj.ProjectEndDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </div>
                                    )}
                                    {!proj.ProjectStartDate && !proj.ProjectEndDate && "—"}
                                </div>
                                <div className="md:col-span-2 flex justify-center">
                                    {proj.IsActive ? (
                                        <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md text-xs font-medium">Active</span>
                                    ) : (
                                        <span className="px-2 py-1 bg-zinc-500/10 text-zinc-400 border border-zinc-500/20 rounded-md text-xs font-medium">Inactive</span>
                                    )}
                                </div>
                                <div className="md:col-span-1 flex items-center justify-end gap-2 mt-4 md:mt-0">
                                    <button
                                        onClick={() => handleOpenEditModal(proj)}
                                        className="p-2 bg-white/5 hover:bg-amber-500/20 hover:text-amber-400 rounded-lg text-zinc-400 transition-colors"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(proj.ProjectID)}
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
                        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-amber-500/5 rounded-t-2xl">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <Briefcase className="w-5 h-5 text-amber-400" />
                                {isEditing ? "Edit Project" : "New Project"}
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-zinc-400 hover:text-white transition-colors p-1"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-6">
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Project Name <span className="text-red-500">*</span></label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.ProjectName}
                                        onChange={(e) => setFormData({ ...formData, ProjectName: e.target.value })}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium"
                                        placeholder="e.g. Europe Trip 2024"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Description</label>
                                    <textarea
                                        value={formData.ProjectDetail}
                                        onChange={(e) => setFormData({ ...formData, ProjectDetail: e.target.value })}
                                        rows={3}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all text-sm resize-none"
                                        placeholder="Project details..."
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-1">Start Date</label>
                                        <input
                                            type="date"
                                            value={formData.ProjectStartDate}
                                            onChange={(e) => setFormData({ ...formData, ProjectStartDate: e.target.value })}
                                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-amber-500 transition-colors [&::-webkit-calendar-picker-indicator]:invert"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-1">End Date</label>
                                        <input
                                            type="date"
                                            value={formData.ProjectEndDate}
                                            onChange={(e) => setFormData({ ...formData, ProjectEndDate: e.target.value })}
                                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-amber-500 transition-colors [&::-webkit-calendar-picker-indicator]:invert"
                                        />
                                    </div>
                                </div>

                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between">
                                    <label className="text-sm font-medium text-zinc-300">Project Status</label>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={formData.IsActive}
                                            onChange={(e) => setFormData({ ...formData, IsActive: e.target.checked })}
                                        />
                                        <div className="w-11 h-6 bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                                        <span className="ml-3 text-sm font-medium text-zinc-400">{formData.IsActive ? "Active" : "Closed"}</span>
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
                                        className="px-6 py-2.5 bg-amber-500 text-zinc-950 rounded-xl font-bold hover:bg-amber-400 transition-colors disabled:opacity-50 shadow-lg shadow-amber-500/20"
                                    >
                                        {processing ? "Saving..." : "Save Project"}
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
