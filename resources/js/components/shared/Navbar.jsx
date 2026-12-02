import { useState } from 'react';
import { Link } from '@inertiajs/react';

const buttonClassName =
    'inline-flex items-center justify-center rounded border px-[18px] py-2 text-[15px] font-semibold transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300';

function TooltipLink({ href, label, description, tooltipId, isActive = false, children }) {
    return (
        <div className="group relative">
            <Link
                href={href}
                aria-label={label}
                aria-describedby={tooltipId}
                aria-current={isActive ? 'page' : undefined}
                className="grid size-10 place-items-center rounded-lg border border-transparent text-white transition-all duration-150 hover:-translate-y-0.5 hover:scale-110 hover:bg-[#0b2a5f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 active:scale-90 aria-[current=page]:bg-[#0b2a5f]"
            >
                {children}
            </Link>
            <span
                id={tooltipId}
                role="tooltip"
                className="pointer-events-none absolute right-0 top-full z-20 mt-2 w-max max-w-56 -translate-y-1 rounded-lg bg-[#0b2a5f] px-3 py-1.5 text-center text-sm text-white opacity-0 shadow-xl transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
            >
                <span className="block font-semibold">{label}</span>
                <span className="block text-xs text-white/80">{description}</span>
            </span>
        </div>
    );
}

export default function Navbar({
    isCustomerLoggedIn = false,
    currentPage = 'home',
    showOrderButton = true,
    hasOverdueRental = false,
    orderBlockReason = null,
    orderBlockedMessage = '',
}) {
    const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

    return (
        <>
            <header className="h-[68px] bg-slate-900">
                <div className="mx-auto flex h-full w-full max-w-[1088px] items-center justify-between px-6">
                    <Link
                        href="/"
                        aria-label="NovaPS home"
                        className="group flex items-center gap-2.5 font-display text-2xl font-bold text-white"
                    >
                        <span className="grid size-[30px] place-items-center rounded-[7px] bg-cyan-400 transition-transform duration-300 ease-[cubic-bezier(.3,1.6,.5,1)] group-hover:-rotate-[8deg] group-hover:scale-110">
                            <svg
                                aria-hidden="true"
                                className="size-5 text-slate-900"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M5 8.5c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7Z" />
                                <path d="M8 10.5h.01M16 10.5h.01M9 14h6M3 11v2M21 11v2" />
                            </svg>
                        </span>
                        NovaPS
                    </Link>

                    {isCustomerLoggedIn ? (
                        <nav
                            aria-label="Main navigation"
                            className="flex items-center gap-1.5 sm:gap-[18px]"
                        >
                            <TooltipLink
                                href="/time-remaining"
                                label="Time Remaining"
                                description="Check your rental time"
                                tooltipId="navbar-time-tooltip"
                                isActive={currentPage === 'time-remaining'}
                            >
                                <svg
                                    aria-hidden="true"
                                    className="size-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                >
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M12 7v5l3 2" />
                                </svg>
                            </TooltipLink>

                            <TooltipLink
                                href="/orders"
                                label="Order Status"
                                description="View your booking status"
                                tooltipId="navbar-orders-tooltip"
                                isActive={currentPage === 'orders'}
                            >
                                <svg
                                    aria-hidden="true"
                                    className="size-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                >
                                    <path d="M7 3h10v18l-5-3-5 3V3Z" />
                                    <path d="M9.5 8h5M9.5 12h5" />
                                </svg>
                            </TooltipLink>

                            {showOrderButton && (
                                <Link
                                    href="/bookings/create"
                                    className={`${buttonClassName} border-transparent bg-cyan-400 px-3 py-[7px] text-slate-900 hover:bg-cyan-300 sm:px-[18px] sm:text-lg`}
                                >
                                    Order Now
                                </Link>
                            )}

                            <div
                                className="group relative"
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
                                    aria-label="Account menu"
                                    aria-describedby="navbar-account-tooltip"
                                    aria-expanded={isAccountMenuOpen}
                                    aria-haspopup="menu"
                                    aria-current={currentPage === 'account' ? 'page' : undefined}
                                    onClick={() => setIsAccountMenuOpen((isOpen) => !isOpen)}
                                    className="grid size-10 place-items-center rounded-lg border border-transparent text-white transition-all duration-150 hover:-translate-y-0.5 hover:scale-110 hover:bg-[#0b2a5f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 active:scale-90 aria-[current=page]:bg-[#0b2a5f]"
                                >
                                    <svg
                                        aria-hidden="true"
                                        className="size-5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                    >
                                        <circle cx="12" cy="8" r="3.5" />
                                        <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
                                    </svg>
                                </button>

                                <span
                                    id="navbar-account-tooltip"
                                    role="tooltip"
                                    className="pointer-events-none absolute right-0 top-full z-20 mt-2 w-max -translate-y-1 rounded-lg bg-[#0b2a5f] px-3 py-1.5 text-sm text-white opacity-0 shadow-xl transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
                                >
                                    Account
                                </span>

                                <div
                                    role="menu"
                                    aria-hidden={!isAccountMenuOpen}
                                    className={`absolute right-0 top-full z-30 mt-3 min-w-48 rounded-lg border border-slate-200 bg-white p-1.5 text-slate-800 shadow-xl transition-all duration-150 ${
                                        isAccountMenuOpen
                                            ? 'visible translate-y-0 opacity-100'
                                            : 'invisible -translate-y-1.5 opacity-0'
                                    }`}
                                >
                                    <Link
                                        href="/account"
                                        role="menuitem"
                                        aria-current={currentPage === 'account' ? 'page' : undefined}
                                        onClick={() => setIsAccountMenuOpen(false)}
                                        className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-slate-100 focus-visible:bg-slate-100 focus-visible:outline-none"
                                    >
                                        My Account
                                    </Link>
                                    <Link
                                        href="/logout"
                                        method="post"
                                        as="button"
                                        role="menuitem"
                                        onClick={() => setIsAccountMenuOpen(false)}
                                        className="block w-full rounded-md px-3 py-2 text-left text-sm text-red-700 transition-colors hover:bg-red-50 focus-visible:bg-red-50 focus-visible:outline-none"
                                    >
                                        Log Out
                                    </Link>
                                </div>
                            </div>
                        </nav>
                    ) : (
                        <nav
                            aria-label="Main navigation"
                            className="flex items-center gap-3 sm:gap-6"
                        >
                            <Link
                                href="/register"
                                className={`${buttonClassName} border-white text-white hover:bg-white/10`}
                            >
                                Sign Up
                            </Link>
                            <Link
                                href="/login"
                                className={`${buttonClassName} border-transparent bg-cyan-400 text-slate-900 hover:bg-cyan-300`}
                            >
                                Log In
                            </Link>
                        </nav>
                    )}
                </div>
            </header>

            {isCustomerLoggedIn && hasOverdueRental && (
                <div role="alert" className="bg-red-700 px-5 py-3.5 text-white">
                    <div className="mx-auto flex w-full max-w-[1088px] items-start gap-3">
                        <span aria-hidden="true" className="mt-0.5 text-lg">
                            ⚠
                        </span>
                        <div className="flex-1">
                            <p className="font-semibold">
                                {orderBlockReason === 'unpaid_late_fee'
                                    ? 'You have an unpaid late fee!'
                                    : 'You have an overdue rental!'}
                            </p>
                            {orderBlockedMessage && (
                                <p className="mt-1 text-sm text-white/90">
                                    {orderBlockedMessage}
                                </p>
                            )}
                        </div>
                        <Link
                            href="/time-remaining"
                            className="shrink-0 rounded font-semibold underline underline-offset-2 hover:text-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            View details
                        </Link>
                    </div>
                </div>
            )}
        </>
    );
}
