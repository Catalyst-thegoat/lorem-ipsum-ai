"use client";

import { useState } from "react";

const words = ["lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit", "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore", "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud", "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo", "consequat"];

const generate = (paragraphs: number, wordsPer: number) => {
  return Array.from({ length: paragraphs }, () => 
    Array.from({ length: wordsPer }, () => words[Math.floor(Math.random() * words.length)]).join(" ")
  ).map((p, i) => <p key={i} className="mb-4">{p.charAt(0).toUpperCase() + p.slice(1)}.</p>);
};

export default function Home() {
  const [paragraphs, setParagraphs] = useState(3);
  const [wordsPer, setWordsPer] = useState(50);
  const [output, setOutput] = useState<React.ReactNode[]>([]);

  const generateLorem = () => setOutput(generate(paragraphs, wordsPer));

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-xl">📝</div>
          <span className="text-xl font-bold">LoremIpsum.ai</span>
        </div>
      </header>
      <div className="max-w-3xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Lorem Ipsum Generator</h1>
          <p className="text-zinc-400 text-lg">Generate placeholder text for your designs</p>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Paragraphs: {paragraphs}</label>
            <input type="range" min="1" max="20" value={paragraphs} onChange={(e) => setParagraphs(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Words per paragraph: {wordsPer}</label>
            <input type="range" min="10" max="100" value={wordsPer} onChange={(e) => setWordsPer(Number(e.target.value))} className="w-full" />
          </div>
        </div>
        <button onClick={generateLorem} className="w-full py-4 rounded-xl font-bold bg-sky-600 hover:opacity-90 mb-8">Generate ↻</button>
        <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">{output.length ? output : <p className="text-zinc-500">Click generate to create placeholder text...</p>}</div>
      </div>
    </div>
  );
}
