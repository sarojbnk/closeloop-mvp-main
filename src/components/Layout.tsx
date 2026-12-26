import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  CalendarPlus,
  LayoutDashboard,
  ListChecks,
  Menu,
  Repeat,
  X,
} from 'lucide-react';

interface LayoutProps {
  children?: React.ReactNode;
}

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/submit', label: 'Submit Meeting', icon: CalendarPlus },
  { to: '/results', label: 'Meeting Results', icon: ListChecks },
  { to: '/follow-up', label: 'Follow-up', icon: Repeat },
];

export default function Layout({ children }: LayoutProps) {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-teal-500/10 text-teal-600'
        : 'text-navy-100/80 hover:bg-white/10 hover:text-white'
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-teal-500/10 text-teal-700'
        : 'text-navy-700 hover:bg-navy-50 hover:text-navy-900'
    }`;

  return (
    <div className="min-h-screen bg-slate-50 text-navy-950">
      <header className="sticky top-0 z-40 bg-navy-950 text-white shadow-md shadow-navy-950/10">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 text-sm font-bold text-white shadow-lg shadow-teal-500/25">
              CL
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-base font-bold tracking-tight">CloseLoop</span>
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-navy-200">
                Meeting to Execution
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map(({ to, label }) => (
              <NavLink key={to} to={to} className={linkClass} end={to === '/'}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-teal-500/15 px-3 py-1 text-xs font-semibold text-teal-300 ring-1 ring-teal-400/30 sm:inline-flex">
              MVP
            </span>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-navy-100 transition hover:bg-white/10 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="animate-fade-in border-t border-white/10 bg-white px-4 pb-4 pt-2 lg:hidden">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setOpen(false)}
                className={mobileLinkClass}
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {children}
      </main>

      <footer className="border-t border-slate-200 py-6">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
          CloseLoop MVP — sample data only, no live integrations.
        </div>
      </footer>
    </div>
  );
}
