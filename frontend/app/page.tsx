import Link from "next/link";
import Glow from "@/components/Glow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FeatureCard from "@/components/FeatureCard";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Glow />
      <Navbar />

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-10 md:pt-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-white/70 ring-1 ring-white/10">
              <span className="text-green-300">●</span> Real-time NLP fraud scoring
            </div>

            <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight md:text-5xl">
              Detect fake job postings <span className="text-white/70">instantly</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
              JobGuard uses TF-IDF + ML classification to flag suspicious job listings and provide a clear Fraud Risk
              Score. Built as an industry-style SaaS demo with explainability.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className="rounded-2xl bg-gradient-to-b from-white/20 to-white/10 px-5 py-3 text-sm font-bold ring-1 ring-white/15 hover:from-white/25 hover:to-white/12"
              >
                Try the Demo →
              </Link>

              <a
                href="#features"
                className="rounded-2xl bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 ring-1 ring-white/10 hover:bg-white/10"
              >
                Explore Features
              </a>
            </div>

            {/* TRUST */}
            <div className="mt-10 grid grid-cols-3 gap-3 rounded-3xl bg-white/[0.03] p-4 ring-1 ring-white/10">
              <div>
                <p className="text-xs text-white/60">Model</p>
                <p className="text-sm font-bold">LogReg + TF-IDF</p>
              </div>
              <div>
                <p className="text-xs text-white/60">Latency</p>
                <p className="text-sm font-bold">~50ms</p>
              </div>
              <div>
                <p className="text-xs text-white/60">Use case</p>
                <p className="text-sm font-bold">Fraud Detection</p>
              </div>
            </div>
          </div>

          {/* HERO MOCK */}
          <div className="rounded-3xl bg-white/[0.04] p-4 ring-1 ring-white/10">
            <div className="rounded-2xl bg-gradient-to-b from-white/10 to-white/5 p-5 ring-1 ring-white/10">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold">Risk Assessment</p>
                <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-bold text-red-300 ring-1 ring-red-500/20">
                  RISK: HIGH
                </span>
              </div>

              <p className="mt-3 text-sm text-white/70">Prediction: Potentially Fake / Scam</p>

              <div className="mt-4 h-2 w-full rounded-full bg-white/10">
                <div className="h-2 w-[82%] rounded-full bg-gradient-to-r from-green-400/80 via-yellow-400/80 to-red-400/80" />
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <p className="text-xs text-white/60">Fraud Probability</p>
                  <p className="mt-1 text-2xl font-black">0.97</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <p className="text-xs text-white/60">Recommendation</p>
                  <p className="mt-1 text-sm font-semibold">Avoid paying any fee.</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {["work from home", "earn money", "no experience", "urgent hiring", "data entry"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/80 ring-1 ring-white/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-black">Features</h2>
        <p className="mt-2 text-sm text-white/70">Everything you need to ship a real fraud scoring product.</p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <FeatureCard icon="📊" title="Fraud Risk Score" desc="Outputs probability & risk level with recommendation." />
          <FeatureCard icon="🧠" title="Explainability" desc="Highlights suspicious keywords for transparency." />
          <FeatureCard icon="⚙️" title="Threshold Control" desc="Tune threshold to balance recall/precision." />
          <FeatureCard icon="🔌" title="API-ready" desc="Designed to integrate with FastAPI backend." />
        </div>
      </section>

      {/* HOW */}
      <section id="how" className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-3xl bg-white/[0.03] p-8 ring-1 ring-white/10">
          <h2 className="text-2xl font-black">How it works</h2>
          <p className="mt-2 text-sm text-white/70">Simple workflow designed for normal users and enterprise teams.</p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { t: "Paste job post", d: "Enter job title + description.", i: "📝" },
              { t: "ML analyzes text", d: "TF-IDF vectorization + classification.", i: "⚡" },
              { t: "Receive report", d: "Risk score and recommendation.", i: "✅" },
            ].map((x) => (
              <div key={x.t} className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                  <span className="text-2xl">{x.i}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold">{x.t}</h3>
                <p className="mt-2 text-sm text-white/70">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section id="metrics" className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10">
            <p className="text-xs text-white/60">Fake Class F1</p>
            <p className="mt-2 text-3xl font-black">0.76</p>
          </div>
          <div className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10">
            <p className="text-xs text-white/60">Recall (Fake)</p>
            <p className="mt-2 text-3xl font-black">0.83</p>
          </div>
          <div className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10">
            <p className="text-xs text-white/60">Vectorization</p>
            <p className="mt-2 text-3xl font-black">TF-IDF</p>
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 p-8 ring-1 ring-white/10">
          <h3 className="text-xl font-black">Ready to try it?</h3>
          <p className="mt-2 text-sm text-white/70">Open the dashboard and run your first prediction in seconds.</p>
          <Link
            href="/dashboard"
            className="mt-5 inline-flex rounded-2xl bg-white/10 px-5 py-3 text-sm font-bold ring-1 ring-white/15 hover:bg-white/15"
          >
            Open Dashboard →
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
