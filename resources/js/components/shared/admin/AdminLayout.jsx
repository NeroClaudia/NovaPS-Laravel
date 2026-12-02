import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

const adminNavigation = [
    { key: 'dashboard', label: 'Dashboard', href: '/admin/dashboard' },
    { key: 'orders', label: 'Orders', href: '/admin/orders' },
    { key: 'time', label: 'Time Remaining', href: '/admin/time-remaining' },
    { key: 'units', label: 'Unit', href: '/admin/units' },
    { key: 'users', label: 'Users', href: '/admin/users' },
];

export default function AdminLayout({
    children,
    staffName = 'Admin',
    active = null,
    logoutUrl = '/logout',
}) {
    const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
    const { url } = usePage();
    const currentPath = url.split('?')[0];
    const activeItem =
        active ??
        adminNavigation.find(
            ({ href }) => currentPath === href || currentPath.startsWith(`${href}/`),
        )?.key;

    return (
        <>
            <header className="flex h-[68px] items-center justify-between gap-4 bg-slate-900 px-4 lg:px-[50px]">
                <Link
                    href="/admin/dashboard"
                    aria-label="NovaPS Dashboard"
                    className="inline-flex items-center gap-2.5 whitespace-nowrap font-display text-2xl font-bold text-white"
                >
                    <span className="grid size-[30px] shrink-0 place-items-center rounded-[7px] bg-cyan-400">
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
                    <span>
                        Nova<span className="text-cyan-400">PS</span>
                    </span>
                </Link>

                <div
                    className="relative"
                    onBlur={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget)) {
                            setIsAccountMenuOpen(false);
                        }
                    }}
                    onKeyDown={(event) => {
                        if (event.key === 'Escape') {
                            setIsAccountMenuOpen(false);
                        }
                    }}
                >
                    <button
                        type="button"
                        aria-label="Admin account menu"
                        aria-haspopup="menu"
                        aria-expanded={isAccountMenuOpen}
                        onClick={() => setIsAccountMenuOpen((isOpen) => !isOpen)}
                        className="flex max-w-[min(50vw,280px)] items-center gap-2 rounded-md border border-slate-300 bg-transparent px-3.5 py-1.5 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                    >
                        <span className="truncate">{staffName}</span>
                        <svg
                            aria-hidden="true"
                            className="size-5 shrink-0"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                        >
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                        </svg>
                    </button>

                    <div
                        role="menu"
                        aria-hidden={!isAccountMenuOpen}
                        className={`absolute right-0 top-[calc(100%+10px)] z-40 min-w-40 rounded-lg bg-white p-1.5 text-sm text-slate-800 shadow-xl transition-all duration-150 ${
                            isAccountMenuOpen
                                ? 'visible translate-y-0 opacity-100'
                                : 'invisible -translate-y-1.5 opacity-0'
                        }`}
                    >
                        <Link
                            href="/"
                            role="menuitem"
                            onClick={() => setIsAccountMenuOpen(false)}
                            className="block rounded-md px-3 py-[9px] transition-colors hover:bg-slate-100 focus-visible:bg-slate-100 focus-visible:outline-none"
                        >
                            View website
                        </Link>
                        <Link
                            href={logoutUrl}
                            method="post"
                            as="button"
                            role="menuitem"
                            onClick={() => setIsAccountMenuOpen(false)}
                            className="block w-full rounded-md px-3 py-[9px] text-left transition-colors hover:bg-slate-100 focus-visible:bg-slate-100 focus-visible:outline-none"
                        >
                            Logout
                        </Link>
                    </div>
                </div>
            </header>

            <div className="grid min-h-[calc(100vh-68px)] grid-cols-1 bg-slate-100 lg:grid-cols-[256px_minmax(0,1fr)]">
                <aside className="min-w-0 bg-slate-900">
                    <nav
                        aria-label="Admin menu"
                        className="flex gap-1 overflow-x-auto p-3 lg:flex-col lg:overflow-visible lg:p-6"
                    >
                        {adminNavigation.map(({ key, label, href }) => {
                            const isActive = activeItem === key;

                            return (
                                <Link
                                    key={key}
                                    href={href}
                                    aria-current={isActive ? 'page' : undefined}
                                    className={`block shrink-0 rounded-md px-4 py-2 text-base leading-6 text-slate-300 transition-[background-color,color,transform] duration-150 hover:translate-x-0.5 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 lg:w-full ${
                                        isActive
                                            ? 'bg-indigo-500 font-semibold text-white hover:translate-x-0 hover:bg-indigo-500'
                                            : ''
                                    }`}
                                >
                                    {label}
                                </Link>
                            );
                        })}
                    </nav>
                </aside>

                <main className="min-w-0 p-4 lg:p-6">{children}</main>
            </div>
        </>
    );
}