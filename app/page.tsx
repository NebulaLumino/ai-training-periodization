"use client";
import { useState } from "react";

export default function TrainingPeriodizationPage() {
  const [sport, setSport] = useState("");
  const [athleticLevel, setAthleticLevel] = useState("");
  const [competitionSchedule, setCompetitionSchedule] = useState("");
  const [trainingAge, setTrainingAge] = useState("");
  const [injuryHistory, setInjuryHistory] = useState("");
  const [equipment, setEquipment] = useState("");
  const [timeCommitment, setTimeCommitment] = useState("");
  const [goals, setGoals] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sport, athleticLevel, competitionSchedule, trainingAge, injuryHistory, equipment, timeCommitment, goals }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(270, 70%, 65%)" }}>
            AI Training Periodization Plan Generator
          </h1>
          <p className="text-gray-400 text-lg">
            Build a scientifically periodized training plan with macrocycles, mesocycles, and peaking protocols tailored to your sport and goals.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Primary Sport *</label>
              <input type="text" required value={sport} onChange={(e) => setSport(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
                placeholder="e.g. Powerlifting, CrossFit, distance running..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Athletic Level</label>
              <select value={athleticLevel} onChange={(e) => setAthleticLevel(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors">
                <option value="">Select level...</option>
                <option>Beginner (0-1 year)</option>
                <option>Intermediate (1-3 years)</option>
                <option>Advanced (3-5 years)</option>
                <option>Elite/Professional (5+ years)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Competition Schedule</label>
            <input type="text" value={competitionSchedule} onChange={(e) => setCompetitionSchedule(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
              placeholder="e.g. Main competition in 16 weeks, tune-up events every 4 weeks..." />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Training Age (years)</label>
              <input type="text" value={trainingAge} onChange={(e) => setTrainingAge(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
                placeholder="e.g. 2 years consistent training" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Time Commitment per Week</label>
              <input type="text" value={timeCommitment} onChange={(e) => setTimeCommitment(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
                placeholder="e.g. 10-12 hours/week" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Available Equipment</label>
            <input type="text" value={equipment} onChange={(e) => setEquipment(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
              placeholder="e.g. Full gym, home gym (barbell + rack), minimal equipment..." />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Injury History</label>
            <textarea value={injuryHistory} onChange={(e) => setInjuryHistory(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
              rows={2} placeholder="e.g. Previous knee injury, lower back issues — or: No injuries" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Specific Goals</label>
            <textarea value={goals} onChange={(e) => setGoals(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
              rows={2} placeholder="e.g. Peak for regional championships, build aerobic base, improve 1RM squat..." />
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "hsl(270, 70%, 55%)" }}>
            {loading ? "Generating Periodization Plan..." : "Generate Periodization Plan"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-xl text-red-300 text-sm">{error}</div>
        )}

        {output && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-200">Your Periodization Plan</h2>
              <span className="text-xs text-gray-500">AI Generated</span>
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}

        <p className="mt-8 text-center text-gray-600 text-xs">
          This tool provides general training guidance. Consult a certified strength & conditioning specialist for personalized programming.
        </p>
      </div>
    </div>
  );
}
