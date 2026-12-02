export default function WhyChooseSection() {
    return (
        <section className="bg-slate-800 pb-16 pt-[62px] text-white">
            <div className="mx-auto w-full max-w-[1088px] px-6">
                <h2 className="mb-10 font-display text-[44px] font-bold max-md:text-4xl">
                    Why choose us?
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="group min-h-[165px] rounded-lg bg-slate-700 px-4 py-8 text-center font-display text-xl font-semibold leading-snug transition-colors duration-200 hover:bg-slate-600">
                        <svg
                            className="mx-auto mb-4 text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                            width="36"
                            height="36"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 6v6l4 2" />
                        </svg>
                        Booking 24/7
                    </div>
                    <div className="group min-h-[165px] rounded-lg bg-slate-700 px-4 py-8 text-center font-display text-xl font-semibold leading-snug transition-colors duration-200 hover:bg-slate-600">
                        <svg
                            className="mx-auto mb-4 text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                            width="36"
                            height="36"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M12 2l3 3-3 3-3-3z" />
                            <path d="M12 16l3 3-3 3-3-3z" />
                            <path d="M2 12l3-3 3 3-3 3z" />
                            <path d="M16 12l3-3 3 3-3 3z" />
                        </svg>
                        A large collection of games
                    </div>
                    <div className="group min-h-[165px] rounded-lg bg-slate-700 px-4 py-8 text-center font-display text-xl font-semibold leading-snug transition-colors duration-200 hover:bg-slate-600">
                        <svg
                            className="mx-auto mb-4 text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                            width="36"
                            height="36"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="5.5" cy="17.5" r="3.5" />
                            <circle cx="18.5" cy="17.5" r="3.5" />
                            <path d="M15 6h-3l-3.5 6.5M5.5 17.5 9 10h9l.5 7.5M15 6h2" />
                        </svg>
                        Free Shipping
                    </div>
                    <div className="group min-h-[165px] rounded-lg bg-slate-700 px-4 py-8 text-center font-display text-xl font-semibold leading-snug transition-colors duration-200 hover:bg-slate-600">
                        <svg
                            className="mx-auto mb-4 text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                            width="36"
                            height="36"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <rect x="3" y="3" width="7" height="7" rx="1" />
                            <rect x="14" y="3" width="7" height="7" rx="1" />
                            <rect x="3" y="14" width="7" height="7" rx="1" />
                            <path d="M14 14h2v2h-2zM19 14h2M14 19h2M18 18h3v3" />
                        </svg>
                        Payment via QRIS
                    </div>
                </div>
            </div>
        </section>
    );
}