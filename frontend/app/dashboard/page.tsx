"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Glow from "@/components/Glow";

type PredictResp = {
  prediction: "FAKE" | "REAL";
  fraud_probability: number;
  risk_level: "LOW" | "MEDIUM" | "HIGH";
  threshold: number;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

function riskStyles(level: PredictResp["risk_level"]) {
  if (level === "LOW") return "bg-green-500/10 text-green-200 ring-1 ring-green-400/20";
  if (level === "MEDIUM") return "bg-yellow-500/10 text-yellow-200 ring-1 ring-yellow-400/20";
  return "bg-red-500/10 text-red-200 ring-1 ring-red-400/20";
}

export default function DashboardPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [threshold, setThreshold] = useState(0.7);
  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState<PredictResp | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const progress = useMemo(() => (res ? Math.min(1, Math.max(0, res.fraud_probability)) : 0), [res]);

  async function predict() {
    setLoading(true);
    setErr(null);
    setRes(null);

    try {
      const r = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, threshold }),
      });

      if (!r.ok) throw new Error(await r.text());
      setRes((await r.json()) as PredictResp);
    } catch (e: any) {
      setErr(e?.message || "Request failed");
    } finally {
      setLoading(false);
    }
  }

  const samples = {
    fake: {
      title: "Data Entry Clerk - Work From Home (Immediate Start)",
      description:
        "URGENT HIRING!!! Work from home and earn money fast. No experience needed. Limited slots available. Earn $500-$1000 per week. Send name, email and phone number to apply today.",
    },
    real: {
      title: "Backend Software Engineer (Python)",
      description:
        "We are looking for a Backend Engineer to build APIs using Python and FastAPI. Requirements: 2+ years experience, SQL, cloud. Benefits include insurance, bonus, flexible hours.",
    },
  };

  return (
    <main className="relative min-h-screen">
      <Glow />
      <Navbar />

      <section className="mx-auto max-w-6xl px-4 pt-10 pb-16">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight">Dashboard</h1>
            <p className="mt-2 text-sm text-white/70">Paste a job listing and receive a Fraud Risk Score instantly.</p>
          </div>

          <Link
            href="/"
            className="rounded-2xl bg-white/5 px-4 py-2 text-sm font-semibold ring-1 ring-white/10 hover:bg-white/10"
          >
            ← Back to landing
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {/* INPUT */}
          <div className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">📝 Job Posting</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setTitle(samples.real.title);
                    setDescription(samples.real.description);
                  }}
                  className="rounded-xl bg-white/5 px-3 py-1.5 text-xs font-bold ring-1 ring-white/10 hover:bg-white/10"
                >
                  Use Real
                </button>
                <button
                  onClick={() => {
                    setTitle(samples.fake.title);
                    setDescription(samples.fake.description);
                  }}
                  className="rounded-xl bg-white/5 px-3 py-1.5 text-xs font-bold ring-1 ring-white/10 hover:bg-white/10"
                >
                  Use Fake
                </button>
              </div>
            </div>

            <label className="mt-4 block text-xs font-semibold text-white/70">Job title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Customer Support Specialist (Remote)"
              className="mt-2 w-full rounded-2xl bg-white/5 px-4 py-3 text-sm text-white ring-1 ring-white/10 outline-none placeholder:text-white/35 focus:ring-white/20"
            />

            <label className="mt-4 block text-xs font-semibold text-white/70">Job description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Paste job description here..."
              rows={8}
              className="mt-2 w-full resize-none rounded-2xl bg-white/5 px-4 py-3 text-sm text-white ring-1 ring-white/10 outline-none placeholder:text-white/35 focus:ring-white/20"
            />

            <div className="mt-4">
              <label className="block text-xs font-semibold text-white/70">
                Fraud threshold: {threshold.toFixed(2)}
              </label>
              <input
                type="range"
                min={0.3}
                max={0.9}
                step={0.05}
                value={threshold}
                onChange={(e) => setThreshold(parseFloat(e.target.value))}
                className="mt-2 w-full"
              />
              <p className="mt-2 text-xs text-white/55">Higher threshold → fewer false positives</p>
            </div>

            <button
              disabled={loading}
              onClick={predict}
              className="mt-5 w-full rounded-2xl bg-gradient-to-b from-white/20 to-white/10 px-5 py-3 text-sm font-black ring-1 ring-white/15 hover:from-white/25 hover:to-white/12 disabled:opacity-60"
            >
              {loading ? "Analyzing…" : "Analyze Risk"}
            </button>

            {err ? <p className="mt-3 text-xs text-red-300">Error: {err}</p> : null}
          </div>

          {/* OUTPUT */}
          <div className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10">
            <h2 className="text-lg font-bold">📊 Risk Assessment</h2>
            <p className="mt-2 text-sm text-white/70">Prediction, score and risk label.</p>

            {!res ? (
              <div className="mt-6 rounded-3xl bg-white/[0.03] p-6 ring-1 ring-white/10">
                <p className="text-sm text-white/60">Run analysis to view results.</p>
              </div>
            ) : (
              <div className="mt-6 rounded-3xl bg-white/[0.03] p-6 ring-1 ring-white/10">
                <div className="flex items-center justify-between gap-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-black ${riskStyles(res.risk_level)}`}>
                    RISK: {res.risk_level}
                  </span>
                  <span className="text-xs text-white/55">threshold: {res.threshold.toFixed(2)}</span>
                </div>

                <p className="mt-4 text-lg font-extrabold">
                  {res.prediction === "FAKE" ? "❌ Potentially Fake / Scam" : "✅ Likely Legit"}
                </p>

                <p className="mt-2 text-sm text-white/70">
                  Fraud Probability Score: <span className="font-bold">{res.fraud_probability.toFixed(2)}</span>
                </p>

                <div className="mt-4 h-2 w-full rounded-full bg-white/10">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-green-400/80 via-yellow-400/80 to-red-400/80"
                    style={{ width: `${Math.round(progress * 100)}%` }}
                  />
                </div>

                <p className="mt-5 text-xs text-white/55">
                  ⚠️ This is a portfolio demo. Always perform manual verification.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
