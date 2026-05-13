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
          <div className="mt-8 grid gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-2xl font-semibold text-slate-800">
                Score
              </h2>
              <p className="text-4xl font-bold text-blue-600 mt-2">
                {result.score}/10
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                Strengths
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                {result.strengths?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                Weaknesses
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                {result.weaknesses?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                Follow-up Questions
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                {result.questions?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
