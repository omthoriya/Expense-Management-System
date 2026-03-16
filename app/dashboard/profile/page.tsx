"use client";

import { useEffect, useState } from "react";
import { User, Mail, Phone, Lock, Save, Calendar, CheckCircle, AlertTriangle } from "lucide-react";

export default function ProfilePage() {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const [formData, setFormData] = useState({
        UserName: "",
        EmailAddress: "",
        MobileNo: "",
        Password: "", // Current password
        NewPassword: "",
        ConfirmPassword: ""
    });

    const fetchProfile = async () => {
        setLoading(true);
        try {
            const userStr = localStorage.getItem("user");
            if (!userStr) return;
            const parsedUser = JSON.parse(userStr);

            const res = await fetch(`/api/profile?userId=${parsedUser.UserID}`);
            if (res.ok) {
                const data = await res.json();
                setProfile(data.user);
                setFormData(prev => ({
                    ...prev,
                    UserName: data.user.UserName,
                    EmailAddress: data.user.EmailAddress,
                    MobileNo: data.user.MobileNo,
                }));
            }
        } catch (error) {
            console.error("Error fetching profile", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(null);

        if (formData.NewPassword && formData.NewPassword !== formData.ConfirmPassword) {
            setMessage({ type: 'error', text: "New passwords do not match." });
            return;
        }

        if (formData.NewPassword && !formData.Password) {
            setMessage({ type: 'error', text: "Please enter your current password to change it." });
            return;
        }

        setProcessing(true);

        try {
            const payload = {
                UserID: profile.UserID,
                UserName: formData.UserName,
                EmailAddress: formData.EmailAddress,
                MobileNo: formData.MobileNo,
                Password: formData.Password || undefined,
                NewPassword: formData.NewPassword || undefined,
            };

            const res = await fetch("/api/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                const data = await res.json();
                setProfile(data.user);

                // Update local storage so sidebar/navbar reflect new name quickly
                const userStr = localStorage.getItem("user");
                if (userStr) {
                    const parsedUser = JSON.parse(userStr);
                    parsedUser.UserName = data.user.UserName;
                    parsedUser.EmailAddress = data.user.EmailAddress;
                    localStorage.setItem("user", JSON.stringify(parsedUser));

                    // Trigger a custom event so layout can update if listening
                    window.dispatchEvent(new Event('userUpdated'));
                }

                setFormData(prev => ({
                    ...prev,
                    Password: "",
                    NewPassword: "",
                    ConfirmPassword: ""
                }));
                setMessage({ type: 'success', text: "Profile updated successfully!" });
            } else {
                const data = await res.json();
                setMessage({ type: 'error', text: data.message || "Failed to update profile." });
            }
        } catch (error) {
            setMessage({ type: 'error', text: "An error occurred during update." });
        } finally {
            setProcessing(false);
            setTimeout(() => setMessage(null), 5000); // Clear message after 5 seconds
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center p-20 text-zinc-500">
                <div className="w-10 h-10 border-2 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                <p>Loading your profile...</p>
            </div>
        );
    }

    if (!profile) return null;

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                    <User className="w-8 h-8 text-indigo-400" />
                    My Profile
                </h1>
                <p className="text-zinc-400 mt-2">Manage your account information and security settings.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Profile Card Sidebar */}
                <div className="md:col-span-1 space-y-6">
                    <div className="p-6 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-xl flex flex-col items-center text-center">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-3xl font-bold text-white mb-4 shadow-xl shadow-indigo-500/20">
                            {profile.UserName ? profile.UserName.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <h2 className="text-xl font-bold text-white">{profile.UserName}</h2>
                        <p className="text-zinc-400 text-sm">{profile.EmailAddress}</p>
                        <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium border border-indigo-500/20">
                            <User className="w-3 h-3" />
                            {profile.Role}
                        </div>
                    </div>

                    <div className="p-6 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-xl">
                        <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wider mb-4 border-b border-white/5 pb-2">Account Details</h3>
                        <div className="space-y-4 text-sm">
                            <div className="flex justify-between items-center text-zinc-400">
                                <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> Joined</span>
                                <span className="text-white font-medium">
                                    {new Date(profile.Created).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-zinc-400">
                                <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Status</span>
                                <span className="text-emerald-400 font-medium">Active</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Edit Form */}
                <div className="md:col-span-2">
                    <div className="p-6 md:p-8 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-xl">

                        {message && (
                            <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 text-sm font-medium border
                                ${message.type === 'success'
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                    : 'bg-red-500/10 text-red-400 border-red-500/20'}`}
                            >
                                {message.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* Personal Info */}
                            <div>
                                <h3 className="text-lg font-bold text-white mb-4 border-b border-white/5 pb-2">Personal Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-zinc-400 mb-1">Full Name</label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                                            <input
                                                type="text"
                                                name="UserName"
                                                required
                                                value={formData.UserName}
                                                onChange={handleChange}
                                                className="w-full bg-black/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-1">Email Address</label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                                            <input
                                                type="email"
                                                name="EmailAddress"
                                                required
                                                value={formData.EmailAddress}
                                                onChange={handleChange}
                                                className="w-full bg-black/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-1">Mobile Number</label>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                                            <input
                                                type="text"
                                                name="MobileNo"
                                                required
                                                value={formData.MobileNo}
                                                onChange={handleChange}
                                                className="w-full bg-black/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Password Change */}
                            <div className="pt-4">
                                <h3 className="text-lg font-bold text-white mb-4 border-b border-white/5 pb-2 flex items-center gap-2">
                                    <Lock className="w-5 h-5 text-zinc-400" />
                                    Change Password (Optional)
                                </h3>
                                <p className="text-xs text-zinc-500 mb-4">Leave these blank if you do not wish to change your password.</p>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-1">Current Password</label>
                                        <input
                                            type="password"
                                            name="Password"
                                            value={formData.Password}
                                            onChange={handleChange}
                                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                                            placeholder="Enter current password to authorize changes"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-zinc-400 mb-1">New Password</label>
                                            <input
                                                type="password"
                                                name="NewPassword"
                                                value={formData.NewPassword}
                                                onChange={handleChange}
                                                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                                                placeholder="New password"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-zinc-400 mb-1">Confirm New Password</label>
                                            <input
                                                type="password"
                                                name="ConfirmPassword"
                                                value={formData.ConfirmPassword}
                                                onChange={handleChange}
                                                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                                                placeholder="Confirm new password"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-white/5 flex justify-end">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex items-center gap-2 px-6 py-3 bg-indigo-500 text-white rounded-xl font-bold hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-500/20 disabled:opacity-50"
                                >
                                    {processing ? (
                                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                                    ) : (
                                        <Save className="w-5 h-5" />
                                    )}
                                    {processing ? "Saving Changes..." : "Save Changes"}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
}
