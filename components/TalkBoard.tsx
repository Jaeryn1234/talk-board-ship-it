"use client";

import { useState, useEffect, useContext } from "react";
import Link from "next/link";
import { Talk } from "@/data/talks";
import TalkForm from "@/components/TalkForm";
import { AuthContext } from "@/components/AuthProvider";

const TalkBoard = () => {
  const { session } = useContext(AuthContext);
  const [talks, setTalks] = useState<Talk[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTalks = async () => {
      setLoading(true);
      const response = await fetch("/api/talks");
      const data: Talk[] = await response.json();
      setTalks(data);
      setLoading(false);
    };

    loadTalks();
  }, []);

  const handleAdded = (talk: Talk) => {
    setTalks([...talks, talk]);
  };

  const handleAccept = async (id: number) => {
    if (!session) {
      return;
    }

    const response = await fetch("/api/talks/" + id, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + session.access_token,
      },
      body: JSON.stringify({ accepted: true }),
    });

    if (response.ok) {
      const updated: Talk = await response.json();
      setTalks(talks.map((talk) => (talk.id === id ? updated : talk)));
    }
  };

  const handleWithdraw = async (id: number) => {
    if (!session) {
      return;
    }

    const response = await fetch("/api/talks/" + id, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + session.access_token },
    });

    if (response.ok) {
      setTalks(talks.filter((talk) => talk.id !== id));
    }
  };

  const loadingText = loading ? "Loading talks…" : "";
  const myId = session ? session.user.id : "";

  return (
    <main className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <section>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Submit a talk</h2>
        {session ? (
          <TalkForm onAdded={handleAdded} />
        ) : (
          <p className="bg-white rounded-xl border border-slate-200 p-6 text-slate-700">
            <Link href="/login" className="font-semibold text-blue-700">Log in</Link> to submit a talk.
          </p>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Submitted so far</h2>
        <p className="text-sm text-slate-500">{loadingText}</p>
        <ul className="flex flex-col gap-3">
          {talks.map((talk) => (
            <li key={talk.id} className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="font-semibold text-slate-900">{talk.title}</p>
              <p className="text-sm text-slate-500">by {talk.name}</p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => handleAccept(talk.id)}
                  disabled={!session}
                  className={
                    talk.accepted
                      ? "rounded-lg px-3 py-1 text-sm font-semibold bg-emerald-100 text-emerald-800"
                      : "rounded-lg px-3 py-1 text-sm font-semibold bg-slate-100 text-slate-700 cursor-pointer"
                  }
                >
                  {talk.accepted ? "Accepted ✓" : "Accept"}
                </button>
                {talk.user_id === myId && (
                  <button
                    onClick={() => handleWithdraw(talk.id)}
                    className="rounded-lg px-3 py-1 text-sm font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
                  >
                    Withdraw
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default TalkBoard;
