export default function StepsSection() {
    return (
        <section id="steps" className="bg-white pb-[50px] pt-14">
            <div className="mx-auto w-full max-w-[1088px] px-6">
                <h2 className="mb-10 font-display text-[44px] font-bold max-md:text-4xl">
                    3 Easy Step Order
                </h2>
                <div
                        className="flex flex-col items-center gap-4 px-2.5 md:flex-row md:items-start md:justify-between"
                >
                    <div className="w-[180px] text-center font-display text-xl font-semibold">
                        <div
                                className="mx-auto mb-2 grid size-16 place-items-center rounded-full bg-indigo-500 text-[32px] text-white"
                        >
                            1
                        </div>
                        Select a Unit &amp; Schedule
                    </div>
                    <svg
                            className="mt-2 hidden shrink-0 text-slate-800 md:block"
                            width="124"
                            height="44"
                            viewBox="0 0 124 44"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            aria-hidden="true"
                    >
                        <path d="M0 22h122M101 1l21 21-21 21"/>
                    </svg>
                    <svg
                            className="shrink-0 text-slate-800 md:hidden"
                            width="44"
                            height="56"
                            viewBox="0 0 44 56"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            aria-hidden="true"
                    >
                        <path d="M22 0v54M1 33l21 21 21-21"/>
                    </svg>
                    <div className="w-[180px] text-center font-display text-xl font-semibold">
                        <div
                                className="mx-auto mb-2 grid size-16 place-items-center rounded-full bg-indigo-500 text-[32px] text-white"
                        >
                            2
                        </div>
                        Fill the Form &amp; Pay
                    </div>
                    <svg
                            className="mt-2 hidden shrink-0 text-slate-800 md:block"
                            width="124"
                            height="44"
                            viewBox="0 0 124 44"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            aria-hidden="true"
                    >
                        <path d="M0 22h122M101 1l21 21-21 21"/>
                    </svg>
                    <svg
                            className="shrink-0 text-slate-800 md:hidden"
                            width="44"
                            height="56"
                            viewBox="0 0 44 56"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            aria-hidden="true"
                    >
                        <path d="M22 0v54M1 33l21 21 21-21"/>
                    </svg>
                    <div className="w-[180px] text-center font-display text-xl font-semibold">
                        <div
                                className="mx-auto mb-2 grid size-16 place-items-center rounded-full bg-indigo-500 text-[32px] text-white"
                        >
                            3
                        </div>
                        The PS will be delivered
                    </div>
                </div>
            </div>
        </section>
    );
}