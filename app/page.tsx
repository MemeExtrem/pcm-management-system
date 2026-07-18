"use client";

import React, { useState } from "react";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"submit" | "status" | "chat">("submit");

  return (
    <main className="min-h-screen bg-black text-white selection:bg-pink-500 selection:text-white flex flex-col justify-between">
      <div>
        {/* Top Navigation Bar */}
        <header className="border-b border-zinc-800 bg-zinc-950 px-6 py-4 sticky top-0 z-50 shadow-md">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div>
              <h1 className="text-3xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.4)]">
                PCM
              </h1>
              <p className="text-xs text-zinc-400 mt-0.5">Management System</p>
            </div>
            
            {/* Tabs Control */}
            <nav className="flex space-x-2 bg-zinc-900 p-1 rounded-xl border border-zinc-800">
              <button
                onClick={() => setActiveTab("submit")}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  activeTab === "submit"
                    ? "bg-pink-600 text-white shadow-[0_0_10px_rgba(219,39,119,0.4)]"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                }`}
              >
                Musik einreichen
              </button>
              <button
                onClick={() => setActiveTab("status")}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  activeTab === "status"
                    ? "bg-pink-600 text-white shadow-[0_0_10px_rgba(219,39,119,0.4)]"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                }`}
              >
                Song-Status
              </button>
              <button
                onClick={() => setActiveTab("chat")}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  activeTab === "chat"
                    ? "bg-pink-600 text-white shadow-[0_0_10px_rgba(219,39,119,0.4)]"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                }`}
              >
                Forum & Chat
              </button>
            </nav>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="max-w-7xl mx-auto p-6">
          {activeTab === "submit" && (
            <section className="space-y-6 animate-fadeIn">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-xl">
                <h2 className="text-xl font-bold text-pink-500 mb-4">Neuen Track einreichen</h2>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">Songtitel</label>
                    <input type="text" placeholder="Z.B. Neon Heartbeat" className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">Genre / Style</label>
                    <input type="text" placeholder="Z.B. Hardstyle, Jumpstyle, Techno" className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition-colors" />
                  </div>
                  <button type="submit" className="w-full bg-pink-600 hover:bg-pink-500 text-white font-bold py-3 px-4 rounded-xl shadow-[0_0_15px_rgba(219,39,119,0.3)] transition-all active:scale-[0.99]">
                    Track absenden
                  </button>
                </form>
              </div>
            </section>
          )}

          {activeTab === "status" && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-xl">
                <h2 className="text-xl font-bold text-yellow-500 mb-4">Warteschlange (Queue)</h2>
                <div className="text-sm text-zinc-500 italic">Keine Songs in der Warteschlange.</div>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-xl">
                <h2 className="text-xl font-bold text-green-500 mb-4">Bereits gespielt</h2>
                <div className="text-sm text-zinc-500 italic">Bisher wurden keine Songs gespielt.</div>
              </div>
            </section>
          )}

          {activeTab === "chat" && (
            <section className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-xl h-[500px] flex flex-col justify-between animate-fadeIn">
              <div>
                <h2 className="text-xl font-bold text-purple-500 mb-4">Live Community Chat</h2>
                <div className="text-sm text-zinc-500 italic">Willkommen im PCM-Chatroom!</div>
              </div>
              <div className="mt-4 border-t border-zinc-800 pt-4">
                <input type="text" placeholder="Nachricht schreiben..." className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors" />
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Footer mit der offiziellen Domain */}
      <footer className="border-t border-zinc-900 bg-zinc-950/50 py-4 text-center text-xs text-zinc-600 mt-12">
        <a 
          href="https://PCM-Records.de" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="hover:text-pink-500 transition-colors font-medium tracking-wide"
        >
          PCM-Records.de
        </a>
        <span className="mx-2">&bull;</span> &copy; {new Date().getFullYear()} All Rights Reserved.
      </footer>
    </main>
  );
}