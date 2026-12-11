import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
    Dumbbell,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    ArrowRight,
} from "lucide-react";
import { getApiErrorMessage } from "../../../Services/api/getApiErrorMessage";
import { useMemberAuth } from "./Provider/MemberAuthProvider";
import { useToast } from "../../UI";

export default function MemberLogin() {
    const navigate = useNavigate();
    const { login } = useMemberAuth();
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
            await login(email, password);

            showToast({
                title: "Welcome back!",
                message: "You have successfully signed in.",
                variant: "success",
            });

            navigate("/member/dashboard", { replace: true });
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
                    <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-200">
                        Your fitness journey
                    </p>

                    <h1 className="text-4xl font-bold leading-tight text-white xl:text-5xl">
                        Your goals.
                        <br />
                        Your progress.
                        <br />
                        Your journey.
                    </h1>

                    <p className="mt-6 max-w-md text-base leading-7 text-emerald-100">
                        Stay connected with your membership, track your workouts,
                        monitor your progress and take control of your fitness journey.
                    </p>
                </div>

                <p className="relative z-10 text-sm text-emerald-200">
                    © {new Date().getFullYear()} FitTrack Nepal. All rights reserved.
                </p>
            </div>

            {/* Right Side */}
            <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
                <div className="w-full max-w-md">
                    <div className="mb-8 flex items-center gap-3 lg:hidden">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                            <Dumbbell size={24} />
                        </div>

                        <span className="text-xl font-bold text-gray-900">
                            FitTrack Nepal
                        </span>
                    </div>

                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-gray-900">
                            Welcome back!
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Sign in to access your member account.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label
                                htmlFor="email"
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
                                    id="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    placeholder="Enter your email"
                                    className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="password"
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
                                    id="password"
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

                        {error && (
                            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Signing in..." : "Sign In"}

                            {!loading && <ArrowRight size={18} />}
                        </button>
                    </form>

                    {/* <div className="mt-6 rounded-lg border border-emerald-100 bg-emerald-50 p-4">
                        <p className="text-sm font-semibold text-emerald-800">
                            Demo Account
                        </p>

                        <p className="mt-2 text-xs text-emerald-700">
                            Use an existing member email from your Members module.
                        </p>

                        <p className="mt-1 text-xs text-emerald-700">
                            Demo password: <strong>member123</strong>
                        </p>
                    </div> */}

                    <p className="mt-8 text-center text-xs text-gray-400">
                        Member Portal · FitTrack Nepal
                    </p>
                </div>
            </div>
        </div>
    );
}