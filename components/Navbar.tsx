"use client";

import { useContext } from "react";
import Link from "next/link";
import { AuthContext } from "@/components/AuthProvider";
import { supabase } from "@/lib/supabase";

const Navbar = () => {
  const { session } = useContext(AuthContext);

  const handleLogOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold text-slate-900">Talk Board</Link>
        {session ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">{session.user.email}</span>
            <button
              onClick={handleLogOut}
              className="text-sm font-semibold text-slate-700 border border-slate-300 px-3 py-1 rounded-full cursor-pointer"
            >
              Log out
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            className="text-sm font-semibold text-white bg-blue-600 px-4 py-1.5 rounded-full"
          >
            Log in
          </Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;
