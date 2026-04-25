"use client";

import { useState } from "react";
import {
  createCharacter,
  getAllCharacters,
  Character,
} from "@/lib/characters";

export default function HomePage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);

  async function handleCreateDummy() {
    try {
      setIsLoading(true);
      setLastAction("Creating dummy character...");

      const created = await createCharacter({
        name: "Test Character",
        description: "Created from homepage test button.",
        tags: { test: true },
        notes: "# Test character\n\nCreated via homepage UI.",
      });

      console.log("Created character", created);
      setLastAction(`Created character: ${created.name} (${created.id})`);
    } catch (error) {
      console.error("Error creating character", error);
      setLastAction("Error creating character – check console.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleLoadAll() {
    try {
      setIsLoading(true);
      setLastAction("Loading all characters...");

      const all = await getAllCharacters();
      console.log("All characters", all);
      setCharacters(all);
      setLastAction(`Loaded ${all.length} characters.`);
    } catch (error) {
      console.error("Error loading characters", error);
      setLastAction("Error loading characters – check console.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center gap-8 p-8">
      <section className="space-y-4">
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
          Knowledge Graph Storytelling
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Build stories from connected knowledge
        </h1>
        <p className="max-w-2xl text-slate-300">
          Initial Next.js foundation is ready. Start building independent,
          testable features on top of this app shell.
        </p>
      </section>

      <section className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h2 className="text-lg font-medium">Firestore test console</h2>
        <p className="text-sm text-slate-400">
          Use these buttons to create a dummy character and load characters from
          Firestore. Open the browser console to see full objects.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCreateDummy}
            disabled={isLoading}
            className="rounded-md bg-cyan-500 px-3 py-1.5 text-sm font-medium text-slate-950 hover:bg-cyan-400 disabled:opacity-60"
          >
            Create dummy character
          </button>
          <button
            type="button"
            onClick={handleLoadAll}
            disabled={isLoading}
            className="rounded-md border border-slate-600 px-3 py-1.5 text-sm font-medium text-slate-100 hover:bg-slate-800 disabled:opacity-60"
          >
            Load all characters
          </button>
        </div>
        {lastAction && (
          <p className="text-sm text-slate-300">
            <span className="font-medium">Last action:</span> {lastAction}
          </p>
        )}
        {characters.length > 0 && (
          <ul className="mt-2 space-y-1 text-sm text-slate-200">
            {characters.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-2">
                <span className="truncate">
                  <span className="font-medium">{c.name}</span>
                  <span className="text-slate-400"> — {c.description}</span>
                </span>
                <span className="text-xs text-slate-500">{c.id}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
