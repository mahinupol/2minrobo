"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { collection, getCountFromServer, doc, setDoc, serverTimestamp } from "firebase/firestore";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsSubmitting(true);

        try {
            // Check number of existing admins
            const coll = collection(db, "users");
            const snapshot = await getCountFromServer(coll);

            if (snapshot.data().count >= 2) {
                setError("Registration is closed. Maximum number of admins reached.");
                setIsSubmitting(false);
                return;
            }

            // Create user
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Save user to Firestore
            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                email: user.email,
                role: "admin",
                createdAt: serverTimestamp(),
            });

            alert("Registration successful!");
            router.push("/create");
        } catch (err: any) {
            console.error(err);
            if (err.code === 'auth/email-already-in-use') {
                setError("Email is already in use.");
            } else {
                // Show the actual error message for debugging
                setError(`Failed to register: ${err.message}`);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-12">
            <h1 className="text-4xl font-black mb-8 uppercase text-center">Admin Register</h1>

            <form onSubmit={handleRegister} className="bg-white border-neo p-8 shadow-neo-lg space-y-6">
                {error && (
                    <div className="bg-red-100 border-2 border-red-500 text-red-700 p-3 font-bold">
                        {error}
                    </div>
                )}

                <div className="bg-yellow-100 border-2 border-yellow-500 text-yellow-800 p-3 font-bold text-sm">
                    Note: Registration is limited to the first 2 admins only.
                </div>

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
                        minLength={6}
                    />
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-black text-white py-3 font-black text-xl uppercase border-2 border-transparent hover:bg-white hover:text-black hover:border-black transition-all shadow-neo hover:shadow-neo-hover disabled:opacity-50"
                >
                    {isSubmitting ? "Registering..." : "Register"}
                </button>
            </form>
        </div>
    );
}
