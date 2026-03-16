"use client";

import { useEffect, useState } from "react";
import { Trash2, Edit2, X } from "lucide-react";

export default function ExpensesPage() {
    const [expenses, setExpenses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [categoriesList, setCategoriesList] = useState<any[]>([]);

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<number | null>(null);

    // Form state
    const [formData, setFormData] = useState({
        Amount: "",
        ExpenseDate: new Date().toISOString().split('T')[0],
        ExpenseDetail: "",
        CategoryID: ""
    });
    const [processing, setProcessing] = useState(false);

    const fetchExpenses = async () => {
        setLoading(true);
        try {
            const userStr = localStorage.getItem("user");
            if (!userStr) return;
            const user = JSON.parse(userStr);

            const res = await fetch(`/api/expenses?userId=${user.UserID}`);
            if (res.ok) {
                const data = await res.json();
                setExpenses(data.expenses);
            }
        } catch (error) {
            console.error("Error fetching expenses", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const userStr = localStorage.getItem("user");
            if (!userStr) return;
            const user = JSON.parse(userStr);

            const res = await fetch(`/api/categories?userId=${user.UserID}&type=expense`);
            if (res.ok) {
                const data = await res.json();
                setCategoriesList(data.categories);
            }
        } catch (error) {
            console.error("Error fetching categories", error);
        }
    };

    useEffect(() => {
        fetchExpenses();
        fetchCategories();
    }, []);

    // Filter UI State
    const categories = ["All", ...Array.from(new Set(expenses.map(exp => exp.category)))];
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredExpenses = selectedCategory === "All"
        ? expenses
        : expenses.filter(exp => exp.category === selectedCategory);

    // Form Handlers
    const handleOpenAddModal = () => {
        setIsEditing(false);
        setEditId(null);
        setFormData({
            Amount: "",
            ExpenseDate: new Date().toISOString().split('T')[0],
            ExpenseDetail: "",
            CategoryID: categoriesList.length > 0 ? String(categoriesList[0].CategoryID) : ""
        });
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (expense: any) => {
        setIsEditing(true);
        setEditId(expense.id);
        const dateObj = new Date(expense.date);
        setFormData({
            Amount: expense.amount ? String(expense.amount) : "",
            ExpenseDate: !isNaN(dateObj.getTime()) ? dateObj.toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
            ExpenseDetail: expense.description !== "N/A" ? expense.description : "",
            CategoryID: expense.categoryId ? String(expense.categoryId) : (categoriesList.length > 0 ? String(categoriesList[0].CategoryID) : "")
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this expense?")) return;

        try {
            const userStr = localStorage.getItem("user");
            if (!userStr) return;
            const user = JSON.parse(userStr);

            const res = await fetch(`/api/expenses?id=${id}&userId=${user.UserID}`, {
                method: "DELETE"
            });

            if (res.ok) {
                fetchExpenses();
            } else {
                alert("Failed to delete");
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
                Amount: parseFloat(formData.Amount)
            };

            let url = "/api/expenses";
            let method = "POST";

            if (isEditing) {
                method = "PUT";
                (payload as any).ExpenseID = editId;
            }

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                setIsModalOpen(false);
                fetchExpenses();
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

    const renderFilters = () => {
        if (expenses.length === 0) return null;

        return (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-1.5 rounded-full border text-sm font-medium transition-colors whitespace-nowrap
                            ${selectedCategory === cat
                                ? "bg-[#83eb85]/20 border-[#83eb85] text-[#83eb85]"
                                : "border-white/10 bg-white/5 text-zinc-400 hover:border-[#83eb85]/50 hover:text-zinc-200"}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        );
    };

    return (
        <div className="space-y-6 relative">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white">Expenses</h1>
                    <p className="text-zinc-400 mt-2">Manage and track your daily expenses.</p>
                </div>
                <button
                    onClick={handleOpenAddModal}
                    className="px-4 py-2 bg-[#83eb85] text-zinc-900 rounded-lg font-medium hover:bg-[#83eb85]/90 transition-colors"
                >
                    + Add Expense
                </button>
            </div>

            {/* Filters */}
            {renderFilters()}

            {/* List */}
            <div className="bg-zinc-900/50 rounded-xl border border-white/10 shadow-sm overflow-hidden backdrop-blur-md">
                <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/10 bg-white/5 text-xs font-semibold text-zinc-400 uppercase tracking-wider hidden md:grid">
                    <div className="col-span-5">Description</div>
                    <div className="col-span-2">Category</div>
                    <div className="col-span-2">Date</div>
                    <div className="col-span-2 text-right">Amount</div>
                    <div className="col-span-1 text-right">Actions</div>
                </div>

                {loading ? (
                    <div className="p-8 text-center text-zinc-500">Loading expenses...</div>
                ) : filteredExpenses.length === 0 ? (
                    <div className="p-8 text-center text-zinc-500">
                        {expenses.length === 0 ? "No expenses found. Start tracking!" : "No expenses match the selected category."}
                    </div>
                ) : (
                    <div className="divide-y divide-white/10">
                        {filteredExpenses.map((expense) => (
                            <div key={expense.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 items-center hover:bg-white/5 transition-colors">
                                <div className="md:col-span-5 flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center border border-red-500/20 shrink-0">
                                        💸
                                    </div>
                                    <span className="font-medium text-zinc-100 line-clamp-1" title={expense.description}>{expense.description}</span>
                                </div>
                                <div className="md:col-span-2 text-sm md:text-base">
                                    <span className="px-2 py-1 rounded-full text-[10px] md:text-xs font-medium bg-white/10 text-white/70 border border-white/10">
                                        {expense.category}
                                    </span>
                                </div>
                                <div className="md:col-span-2 text-sm text-zinc-400">
                                    {new Date(expense.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </div>
                                <div className="md:col-span-2 text-left md:text-right font-semibold text-white">
                                    -${Number(expense.amount).toFixed(2)}
                                </div>
                                <div className="md:col-span-1 flex items-center justify-end gap-2 mt-2 md:mt-0">
                                    <button
                                        onClick={() => handleOpenEditModal(expense)}
                                        className="p-2 bg-white/5 hover:bg-blue-500/20 hover:text-blue-400 rounded-lg text-zinc-400 transition-colors"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(expense.id)}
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
                        <div className="flex items-center justify-between p-5 border-b border-white/10">
                            <h3 className="text-xl font-bold text-white">
                                {isEditing ? "Edit Expense" : "Add New Expense"}
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-zinc-400 hover:text-white transition-colors p-1"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-5">
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Description</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.ExpenseDetail}
                                        onChange={(e) => setFormData({ ...formData, ExpenseDetail: e.target.value })}
                                        className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#83eb85] transition-colors"
                                        placeholder="e.g. Grocery Shopping"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-1">Amount ($)</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            required
                                            value={formData.Amount}
                                            onChange={(e) => setFormData({ ...formData, Amount: e.target.value })}
                                            className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#83eb85] transition-colors"
                                            placeholder="0.00"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-1">Date</label>
                                        <input
                                            type="date"
                                            required
                                            value={formData.ExpenseDate}
                                            onChange={(e) => setFormData({ ...formData, ExpenseDate: e.target.value })}
                                            className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#83eb85] transition-colors [&::-webkit-calendar-picker-indicator]:invert"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Category</label>
                                    <select
                                        required
                                        value={formData.CategoryID}
                                        onChange={(e) => setFormData({ ...formData, CategoryID: e.target.value })}
                                        className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#83eb85] transition-colors appearance-none"
                                    >
                                        <option value="" disabled>Select a category</option>
                                        {categoriesList.map((cat) => (
                                            <option key={cat.CategoryID} value={cat.CategoryID}>
                                                {cat.CategoryName}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="mt-6 flex justify-end gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="px-4 py-2.5 rounded-xl font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="px-6 py-2.5 bg-[#83eb85] text-zinc-900 rounded-xl font-bold hover:bg-[#83eb85]/90 transition-colors disabled:opacity-50"
                                    >
                                        {processing ? "Saving..." : "Save Expense"}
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
