
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { getApiErrorMessage } from "../../../Services/api/getApiErrorMessage";
import {
    Dumbbell,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    ArrowRight,
    ShieldCheck,
} from "lucide-react";

import { useAdminAuth } from "./Provider/AdminAuthProvider";
import { useToast } from "../../UI";

export default function AdminLogin() {
    const navigate = useNavigate();
    const { login } = useAdminAuth();
    const { showToast } = useToast();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            await login(email.trim(), password);

            showToast({
                title: "Welcome back, Admin!",
                message: "You have successfully signed in to the Admin Portal.",
                variant: "success",
            });

            navigate("/admin/dashboard", { replace: true });
        } catch (err) {
            setError(
                getApiErrorMessage(
                    err,
                    "Unable to sign in. Please try again."
                )
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Left Side */}
            <div className="relative hidden overflow-hidden bg-emerald-700 lg:flex lg:w-1/2 lg:flex-col lg:justify-between lg:p-12">
                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-600/50" />
                <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-emerald-800/60" />

                <div className="relative z-10 flex items-center gap-3 text-white">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                        <Dumbbell size={25} />
                    </div>

                    <span className="text-xl font-bold">
                        FitTrack Nepal
                    </span>
                </div>

                <div className="relative z-10 max-w-lg">
                    <div className="mb-4 flex items-center gap-2 text-emerald-200">
                        <ShieldCheck size={19} />
                        <p className="text-sm font-semibold uppercase tracking-widest">
                            Administration Portal
                        </p>
                    </div>

                    <h1 className="text-4xl font-bold leading-tight text-white xl:text-5xl">
                        Manage your gym.
                        <br />
                        Empower your members.
                        <br />
                        Track your success.
                    </h1>

                    <p className="mt-6 max-w-md text-base leading-7 text-emerald-100">
                        Manage memberships, trainers, attendance, workout
                        programs and daily gym operations from one centralized
                        dashboard.
                    </p>
                </div>

                <p className="relative z-10 text-sm text-emerald-200">
                    © {new Date().getFullYear()} FitTrack Nepal. All rights reserved.
                </p>
            </div>

            {/* Right Side */}
            <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
                <div className="w-full max-w-md">
                    {/* Mobile Logo */}
                    <div className="mb-8 flex items-center gap-3 lg:hidden">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                            <Dumbbell size={24} />
                        </div>

                        <span className="text-xl font-bold text-gray-900">
                            FitTrack Nepal
                        </span>
                    </div>

                    {/* Heading */}
                    <div className="mb-8">
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                            <ShieldCheck size={15} />
                            Admin Portal
                        </div>

                        <h2 className="text-3xl font-bold text-gray-900">
                            Welcome back!
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Sign in to access your administration dashboard.
                        </p>
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label
                                htmlFor="admin-email"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="admin-email"
                                    type="email"
                                    required
                                    autoComplete="username"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    placeholder="Enter your admin email"
                                    className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="admin-password"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <LockKeyhole
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="admin-password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    autoComplete="current-password"
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    placeholder="Enter your password"
                                    className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-11 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword((previous) => !previous)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? (
                                        <EyeOff size={18} />
                                    ) : (
                                        <Eye size={18} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Signing in..." : "Sign In"}

                            {!loading && <ArrowRight size={18} />}
                        </button>
                    </form>

                    {/* Footer */}
                    <p className="mt-8 text-center text-xs text-gray-400">
                        Secure Administration · FitTrack Nepal
                    </p>
                </div>
            </div>
        </div>
    );
}
