"use client";

import { useEffect, useState } from "react";
import { Trash2, Edit2, X, PieChart, Tag, Plus } from "lucide-react";

export default function CategoriesPage() {
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<number | null>(null);

    // Form state
    const [formData, setFormData] = useState({
        CategoryName: "",
        Description: "",
        IsExpense: true,
        IsIncome: false
    });
    const [processing, setProcessing] = useState(false);

    const fetchCategories = async () => {
        setLoading(true);
        try {
            const userStr = localStorage.getItem("user");
            if (!userStr) return;
            const user = JSON.parse(userStr);

            // Fetch ALL categories for the user
            const res = await fetch(`/api/categories?userId=${user.UserID}`);
            if (res.ok) {
                const data = await res.json();
                setCategories(data.categories);
            }
        } catch (error) {
            console.error("Error fetching categories", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleOpenAddModal = () => {
        setIsEditing(false);
        setEditId(null);
        setFormData({
            CategoryName: "",
            Description: "",
            IsExpense: true,
            IsIncome: false
        });
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (cat: any) => {
        setIsEditing(true);
        setEditId(cat.CategoryID);
        setFormData({
            CategoryName: cat.CategoryName,
            Description: cat.Description || "",
            IsExpense: cat.IsExpense,
            IsIncome: cat.IsIncome
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this category? (It will fail if the category is used in existing transactions)")) return;

        try {
            const userStr = localStorage.getItem("user");
            if (!userStr) return;
            const user = JSON.parse(userStr);

            const res = await fetch(`/api/categories?id=${id}&userId=${user.UserID}`, {
                method: "DELETE"
            });

            if (res.ok) {
                fetchCategories();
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

        if (!formData.IsExpense && !formData.IsIncome) {
            alert("Category must be at least an Expense or an Income.");
            return;
        }

        setProcessing(true);

        try {
            const userStr = localStorage.getItem("user");
            if (!userStr) return;
            const user = JSON.parse(userStr);

            const payload = {
                ...formData,
                UserID: user.UserID,
            };

            let url = "/api/categories";
            let method = "POST";

            if (isEditing) {
                method = "PUT";
                (payload as any).CategoryID = editId;
            }

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                setIsModalOpen(false);
                fetchCategories();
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
                        <Tag className="w-8 h-8 text-indigo-400" />
                        Categories
                    </h1>
                    <p className="text-zinc-400 mt-2">Manage personal transaction categories.</p>
                </div>
                <button
                    onClick={handleOpenAddModal}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-500 text-white rounded-lg font-medium hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-500/20"
                >
                    <Plus className="w-5 h-5" />
                    Add Category
                </button>
            </div>

            {/* List */}
            <div className="bg-zinc-900/50 rounded-xl border border-white/10 shadow-sm overflow-hidden backdrop-blur-md">
                <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/10 bg-white/5 text-xs font-semibold text-zinc-400 uppercase tracking-wider hidden md:grid">
                    <div className="col-span-5">Category Name</div>
                    <div className="col-span-4">Description</div>
                    <div className="col-span-2 text-center">Type</div>
                    <div className="col-span-1 text-right">Actions</div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center p-12 text-zinc-500">
                        <div className="w-8 h-8 border-2 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                        <p>Loading categories...</p>
                    </div>
                ) : categories.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-12 text-zinc-500">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                            <PieChart className="w-8 h-8 opacity-50" />
                        </div>
                        <p className="text-lg font-medium text-white mb-1">No categories found</p>
                        <p className="text-sm">Create your first category to start tracking.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-white/10">
                        {categories.map((cat) => (
                            <div key={cat.CategoryID} className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 items-center hover:bg-white/5 transition-colors">
                                <div className="md:col-span-5 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20 shrink-0">
                                        <Tag className="w-5 h-5" />
                                    </div>
                                    <span className="font-bold text-zinc-100">{cat.CategoryName}</span>
                                </div>
                                <div className="md:col-span-4 text-sm text-zinc-400 truncate pr-4">
                                    {cat.Description || "—"}
                                </div>
                                <div className="md:col-span-2 flex justify-center gap-1 text-xs">
                                    {cat.IsExpense && (
                                        <span className="px-2 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded-md">Expense</span>
                                    )}
                                    {cat.IsIncome && (
                                        <span className="px-2 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-md">Income</span>
                                    )}
                                </div>
                                <div className="md:col-span-1 flex items-center justify-end gap-2 mt-4 md:mt-0">
                                    <button
                                        onClick={() => handleOpenEditModal(cat)}
                                        className="p-2 bg-white/5 hover:bg-indigo-500/20 hover:text-indigo-400 rounded-lg text-zinc-400 transition-colors"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(cat.CategoryID)}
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
                        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-indigo-500/5 rounded-t-2xl">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <Tag className="w-5 h-5 text-indigo-400" />
                                {isEditing ? "Edit Category" : "New Category"}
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
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Category Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.CategoryName}
                                        onChange={(e) => setFormData({ ...formData, CategoryName: e.target.value })}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium"
                                        placeholder="e.g. Travel"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Description (Optional)</label>
                                    <input
                                        type="text"
                                        value={formData.Description}
                                        onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
                                        placeholder="Add a short description"
                                    />
                                </div>

                                <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                                    <label className="block text-sm font-medium text-zinc-300 mb-3">Category Type</label>
                                    <div className="flex gap-6">
                                        <label className="flex items-center gap-2 cursor-pointer group">
                                            <input
                                                type="checkbox"
                                                checked={formData.IsExpense}
                                                onChange={(e) => setFormData({ ...formData, IsExpense: e.target.checked })}
                                                className="w-4 h-4 rounded border-white/20 bg-black text-red-500 focus:ring-red-500 focus:ring-offset-black"
                                            />
                                            <span className="text-sm text-zinc-400 group-hover:text-red-400 transition-colors">Used for Expenses</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer group">
                                            <input
                                                type="checkbox"
                                                checked={formData.IsIncome}
                                                onChange={(e) => setFormData({ ...formData, IsIncome: e.target.checked })}
                                                className="w-4 h-4 rounded border-white/20 bg-black text-blue-500 focus:ring-blue-500 focus:ring-offset-black"
                                            />
                                            <span className="text-sm text-zinc-400 group-hover:text-blue-400 transition-colors">Used for Income</span>
                                        </label>
                                    </div>
                                    <p className="text-[10px] text-zinc-500 mt-2">
                                        * You can select both if a category is used for both income and expenses.
                                    </p>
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
                                        className="px-6 py-2.5 bg-indigo-500 text-white rounded-xl font-bold hover:bg-indigo-600 transition-colors disabled:opacity-50 shadow-lg shadow-indigo-500/20"
                                    >
                                        {processing ? "Saving..." : "Save Category"}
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
