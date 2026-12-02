import { Link } from '@inertiajs/react';

export default function AuthNavbar() {
    return (
        <header className="h-[68px] bg-slate-900">
            <div className="mx-auto flex h-full w-full max-w-[1088px] items-center justify-between px-6">
                <Link
                    href="/"
                    aria-label="NovaPS home"
                    className="group flex items-center gap-2.5 font-display text-2xl font-bold text-white transition-transform duration-150 active:scale-95"
                >
                    <span className="grid size-[30px] place-items-center rounded-[7px] bg-cyan-400 transition-transform duration-300 ease-[cubic-bezier(.3,1.6,.5,1)] group-hover:-rotate-[8deg] group-hover:scale-110">
                        <svg
                            aria-hidden="true"
                            className="size-5 text-slate-900"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <rect x="2" y="6" width="20" height="12" rx="3" />
                            <path d="M6 12h4M8 10v4" />
                            <circle cx="15.5" cy="11" r=".6" />
                            <circle cx="17.5" cy="13" r=".6" />
                        </svg>
                    </span>
                    Nova<span className="text-cyan-400">PS</span>
                </Link>

                <nav aria-label="Authentication navigation" className="flex items-center gap-2 sm:gap-4">
                    <Link
                        href="/account"
                        className="inline-flex items-center justify-center rounded border border-white px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:px-[18px] sm:text-[15px]"
                    >
                        My Account
                    </Link>
                    <Link
                        href="/login"
                        className="inline-flex items-center justify-center rounded border border-white px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:px-[18px] sm:text-[15px]"
                    >
                        Login
                    </Link>
                    <Link
                        href="/register"
                        className="inline-flex items-center justify-center rounded border border-white px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:px-[18px] sm:text-[15px]"
                    >
                        Sign Up
                    </Link>
                </nav>
            </div>
        </header>
    );
}