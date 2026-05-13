"use client";

import { useState } from "react";

export default function Home() {
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const runAnalysis = async () => {
  if (!transcript.trim()) return;

  setLoading(true);

  try {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ transcript }),
    });

    const data = await response.json();

    try {
      setResult(JSON.stringify(JSON.parse(data.result), null, 2));
    } catch {
      setResult(data.result);
    }

  } catch (error) {
    setResult("Analysis failed");
  }

  setLoading(false);
};

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-black">
          Supervisor Feedback Analyzer
        </h1>

        <textarea
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          className="w-full h-64 p-4 rounded-lg border border-gray-300 text-gray-800"
          placeholder="Paste supervisor transcript here..."
        />

        <button
          onClick={runAnalysis}
          className="mt-4 px-6 py-3 bg-black text-white rounded-lg"
        >
          {loading ? "Analyzing..." : "Run Analysis"}
        </button>

        {result && (
          <pre className="mt-6 p-4 bg-white rounded-lg text-black overflow-auto whitespace-pre-wrap">
            {result}
          </pre>
        )}
      </div>
    </main>
  );
}
