
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6  text-black">
          Supervisor Feedback Analyzer
        </h1>

        <textarea
          className="w-full h-64 p-4 rounded-lg border border-gray-300 text-gray-800"
          placeholder="Paste supervisor transcript here..."
        />

        <button className="mt-4 px-6 py-3 bg-black text-white rounded-lg">
          Run Analysis
        </button>
      </div>
    </main>
  );
}
