"use client";

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="border-b-4 border-black bg-white p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <img src="/logo.png" alt="2 Minutes Robotics" className="h-[4.5rem] w-auto" />
        </Link>
        <div className="flex gap-4 items-center">
          <Link
            href="/"
            className="font-bold border-2 border-black px-4 py-2 shadow-neo-sm hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all bg-accent"
          >
            Home
          </Link>

          {user ? (
            <>
              <Link
                href="/create"
                className="font-bold border-2 border-black px-4 py-2 shadow-neo-sm hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all bg-primary text-white"
              >
                Create Post
              </Link>
              <button
                onClick={logout}
                className="font-bold border-2 border-black px-4 py-2 shadow-neo-sm hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all bg-white hover:bg-gray-100"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex gap-2">
              <Link
                href="/login"
                className="font-bold border-2 border-black px-4 py-2 shadow-neo-sm hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all bg-white hover:bg-gray-100"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="font-bold border-2 border-black px-4 py-2 shadow-neo-sm hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all bg-accent text-black"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
