"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        try {
            await signInWithEmailAndPassword(auth, email, password);
            router.push("/create");
        } catch (err: any) {
            setError("Invalid email or password.");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-12">
            <h1 className="text-4xl font-black mb-8 uppercase text-center">Admin Login</h1>

            <form onSubmit={handleLogin} className="bg-white border-neo p-8 shadow-neo-lg space-y-6">
                {error && (
                    <div className="bg-red-100 border-2 border-red-500 text-red-700 p-3 font-bold">
                        {error}
                    </div>
                )}

                <div>
                    <label className="block font-bold mb-2 uppercase">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border-2 border-black p-3 font-bold focus:outline-none focus:ring-4 focus:ring-accent"
                        required
                    />
                </div>

                <div>
                    <label className="block font-bold mb-2 uppercase">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border-2 border-black p-3 font-bold focus:outline-none focus:ring-4 focus:ring-accent"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-black text-white py-3 font-black text-xl uppercase border-2 border-transparent hover:bg-white hover:text-black hover:border-black transition-all shadow-neo hover:shadow-neo-hover"
                >
                    Login
                </button>
            </form>
        </div>
    );
}
