
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  Wallet,
  LayoutDashboard,
  ArrowLeftRight,
  CreditCard,
  Tags,
  PiggyBank,
  Target,
  Settings,
  LogOut,
  MoreHorizontal,
  Plus,
  X,
} from "lucide-react";

import { useAuth } from "../contexts/AuthContext";

const navigation = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Transactions",
    path: "/transactions",
    icon: ArrowLeftRight,
  },
  {
    name: "Accounts",
    path: "/accounts",
    icon: CreditCard,
  },
  {
    name: "Categories",
    path: "/categories",
    icon: Tags,
  },
  {
    name: "Budgets",
    path: "/budgets",
    icon: PiggyBank,
  },
  {
    name: "Savings Goals",
    path: "/savings",
    icon: Target,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

const primaryMobileNavigation = navigation.slice(0, 3);

const moreNavigation = navigation.slice(3);

export default function MainLayout() {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [isMoreOpen, setIsMoreOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-emerald-50 text-emerald-700"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  const isMoreActive = moreNavigation.some(
    (item) => window.location.pathname === item.path
  );

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Desktop Sidebar - Unchanged */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-200 bg-white lg:flex lg:flex-col">

        <div className="flex h-20 items-center gap-3 border-b border-slate-200 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <Wallet size={22} />
          </div>

          <span className="text-xl font-bold tracking-tight text-slate-900">
            PocketLedger
          </span>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-6">
          <p className="mb-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Menu
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={navLinkClass}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-4">
          <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700">
              {user?.name?.charAt(0).toUpperCase() ?? "U"}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900">
                {user?.name ?? "User"}
              </p>

              <p className="truncate text-xs text-slate-500">
                {user?.email ?? ""}
              </p>
            </div>

            <button
              onClick={logout}
              title="Sign out"
              aria-label="Sign out"
              className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64">

        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6 lg:px-8">

          <div className="flex items-center gap-2 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <Wallet size={20} />
            </div>

            <span className="text-lg font-bold text-slate-900">
              PocketLedger
            </span>
          </div>

          <div className="hidden lg:block">
            <p className="text-sm text-slate-500">
              Welcome back,{" "}
              <span className="font-semibold text-slate-900">
                {user?.name ?? "User"}
              </span>
            </p>
          </div>

          <div className="ml-auto flex items-center gap-3 lg:hidden">
            <span className="text-sm font-medium text-slate-700">
              {user?.name ?? "User"}
            </span>

            <button
              onClick={logout}
              title="Sign out"
              aria-label="Sign out"
              className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 pb-28 sm:p-6 lg:p-8 lg:pb-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile More Menu */}
      {isMoreOpen && (
        <>
          <button
            aria-label="Close menu"
            onClick={() => setIsMoreOpen(false)}
            className="fixed inset-0 z-40 bg-black/20 lg:hidden"
          />

          <div className="fixed bottom-20 right-4 z-50 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl lg:hidden">
            <div className="flex items-center justify-between px-3 py-2">
              <span className="text-sm font-semibold text-slate-900">
                More
              </span>

              <button
                onClick={() => setIsMoreOpen(false)}
                aria-label="Close more menu"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            {moreNavigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end
                  onClick={() => setIsMoreOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-emerald-50 text-emerald-700"
                        : "text-slate-600 hover:bg-slate-50"
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.name}
                </NavLink>
              );
            })}
          </div>
        </>
      )}

      {/* Mobile Bottom Navigation - 4 Tabs */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white lg:hidden">
        <div className="grid grid-cols-4 px-2 py-2">

          {primaryMobileNavigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setIsMoreOpen(false)}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-xs transition ${
                    isActive
                      ? "font-semibold text-emerald-600"
                      : "text-slate-500 hover:text-slate-900"
                  }`
                }
              >
                <Icon size={21} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}

          {/* More Tab */}
          <button
            onClick={() => setIsMoreOpen(!isMoreOpen)}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-xs transition ${
              isMoreOpen || isMoreActive
                ? "font-semibold text-emerald-600"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <MoreHorizontal size={21} />
            <span>More</span>
          </button>

        </div>
      </nav>


      {/* Floating Add Transaction Button - Dashboard & Transactions Only */}
      {(window.location.pathname === "/" ||
        window.location.pathname === "/transactions") && (
        <button
          onClick={() => navigate("/transactions")}
          aria-label="Add transaction"
          title="Add transaction"
          className="fixed bottom-24 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 transition hover:scale-105 hover:bg-emerald-700 active:scale-95 lg:hidden"
        >
          <Plus size={28} strokeWidth={2.5} />
        </button>
      )}


    </div>
  );
}
