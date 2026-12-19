
import { Link, Outlet } from "react-router-dom";
import { Wallet, ShieldCheck, TrendingUp } from "lucide-react";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-2">

      {/* Left: Authentication Form */}
      <div className="flex min-h-screen flex-col px-6 py-8 sm:px-12 lg:px-16">

        <Link to="/login" className="flex items-center gap-3">
          <div className="rounded-xl bg-emerald-100 p-2.5">
            <Wallet className="h-6 w-6 text-primary" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            PocketLedger
          </span>
        </Link>

        <main className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </main>

        <footer className="text-center text-xs text-slate-400">
          © {new Date().getFullYear()} PocketLedger. All rights reserved.
        </footer>
      </div>

      {/* Right: Branding Panel */}
      <div className="relative hidden overflow-hidden bg-emerald-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-700/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 text-emerald-300">
            <ShieldCheck size={20} />
            <span className="text-sm font-medium">
              Your finances, organized.
            </span>
          </div>
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="mb-8 inline-flex rounded-2xl bg-white/10 p-5 backdrop-blur">
            <TrendingUp size={48} className="text-emerald-300" />
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight">
            Take control of your financial future.
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-emerald-100/70">
            Track your spending, manage your budgets, and work
            towards your savings goals — all in one place.
          </p>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-2">
              <div className="h-9 w-9 rounded-full border-2 border-emerald-950 bg-emerald-300" />
              <div className="h-9 w-9 rounded-full border-2 border-emerald-950 bg-teal-300" />
              <div className="h-9 w-9 rounded-full border-2 border-emerald-950 bg-lime-300" />
            </div>
            <span className="text-sm text-emerald-100/70">
              Your money. Your goals. Your future.
            </span>
          </div>
        </div>

        <div className="relative z-10 text-sm text-emerald-100/50">
          Manage your finances wherever life takes you.
        </div>
      </div>
    </div>
  );
}
