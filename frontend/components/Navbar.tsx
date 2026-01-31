import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070a12]/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 font-extrabold tracking-tight">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
            🛡️
          </span>
          <span className="text-lg">JobGuard</span>
          <span className="ml-2 hidden rounded-full bg-green-500/10 px-2 py-0.5 text-xs font-bold text-green-300 ring-1 ring-green-400/20 md:inline">
            SaaS Demo
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
          <a href="#features" className="hover:text-white">
            Features
          </a>
          <a href="#how" className="hover:text-white">
            How it works
          </a>
          <a href="#metrics" className="hover:text-white">
            Model
          </a>
          <Link
            href="/dashboard"
            className="rounded-xl bg-white/10 px-4 py-2 font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
          >
            Try Demo
          </Link>
        </nav>

        <Link
          href="/dashboard"
          className="md:hidden rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/15"
        >
          Try
        </Link>
      </div>
    </header>
  );
}
