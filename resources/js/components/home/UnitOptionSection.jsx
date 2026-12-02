const actionButtonBaseClassName = 'inline-block cursor-pointer rounded-md border px-8 py-3 text-center text-lg font-medium transition-all duration-150 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:brightness-110 active:translate-y-0 active:scale-95 active:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400';

export default function UnitOptionSection() {
    return (
        <section id="units" className="bg-slate-50 pb-8 pt-[38px]">
            <div className="mx-auto w-full max-w-[1088px] px-6">
                <h2 className="text-center font-display text-5xl font-bold max-md:text-4xl">
                    Unit Options &amp; Prices
                </h2>
                <p
                    id="unitsMessage"
                    role="status"
                    aria-live="polite"
                    className="mt-3 text-center text-sm text-slate-500"
                >
                    No units are listed yet
                </p>
                <div
                    className="mt-1 grid grid-cols-[minmax(0,340px)] items-stretch justify-center gap-7 md:grid-cols-[repeat(2,340px)]"
                >
                    {/* PS3 */}
                    <article className="flex flex-col rounded-[10px] border border-slate-200 bg-white p-6">
                        <div className="flex justify-between text-[15px]">
                            <strong className="font-semibold text-black">PS3</strong>
                            <span data-stock="ps3" className="text-red-600">
                                Available now: 0
                            </span>
                        </div>
                        <p className="mb-[18px] mt-9 font-display text-[32px] font-bold text-black">
                            <span data-price="ps3">—</span>
                            <small className="font-sans text-base font-normal text-slate-500">
                                /day
                            </small>
                        </p>
                        <ul className="grid gap-1 text-[15px]">
                            <FeatureItem>1 PlayStation console + 2 controller</FeatureItem>
                            <FeatureItem>A large collection of games</FeatureItem>
                            <FeatureItem>HDMI Cable</FeatureItem>
                        </ul>
                        <details
                            className="group/games mt-4 w-fit rounded-xl open:w-full open:bg-slate-200 open:px-1.5 open:pb-4 open:pt-1.5"
                        >
                            <summary
                                className="cursor-pointer list-none rounded-md bg-slate-200 px-[18px] py-[3px] text-[15px] text-slate-500 transition-colors hover:bg-slate-300 group-open/games:bg-transparent group-open/games:p-0 group-open/games:pb-1.5 group-open/games:hover:bg-transparent [&::-webkit-details-marker]:hidden"
                            >
                                See all game
                            </summary>
                            <ol
                                className="list-decimal pl-[34px] text-[13px] leading-[1.55] text-slate-500"
                            >
                                <li>EA FC26 (FIFA 26)</li>
                                <li>Grand Theft Auto V (GTA V)</li>
                                <li>Naruto Shippuden Ultimate Ninja Storm 4</li>
                                <li>MotoGP 24</li>
                                <li>Mortal Kombat 11</li>
                                <li>Need For Speed Heat</li>
                                <li>Takken 7</li>
                                <li>Red Dead Redemption 2 (RDR 2)</li>
                            </ol>
                        </details>
                        <div className="mt-auto pt-6">
                            <a
                                href="/pages/order-form.php?unit=ps3"
                                data-order
                                data-order-unit="ps3"
                                className={`${actionButtonBaseClassName} w-full border-transparent bg-indigo-500 text-white`}
                            >
                                Choose &amp; Rent
                            </a>
                        </div>
                    </article>

                    {/* PS4 */}
                    <article className="flex flex-col rounded-[10px] border border-indigo-500 bg-white p-6">
                        <div className="flex justify-between text-[15px]">
                            <strong className="font-semibold text-black">PS4</strong>
                            <span data-stock="ps4" className="text-red-600">
                                Available now: 0
                            </span>
                        </div>
                        <p className="mb-[18px] mt-9 font-display text-[32px] font-bold text-black">
                            <span data-price="ps4">—</span>
                            <small className="font-sans text-base font-normal text-slate-500">
                                /day
                            </small>
                        </p>
                        <ul className="grid gap-1 text-[15px]">
                            <FeatureItem>1 PlayStation console + 2 controller</FeatureItem>
                            <FeatureItem>A large collection of games</FeatureItem>
                            <FeatureItem>HDMI Cable</FeatureItem>
                            <FeatureItem>
                                Best display quality &amp; new additional features
                            </FeatureItem>
                        </ul>
                        <details
                            className="group/games mt-4 w-fit rounded-xl open:w-full open:bg-slate-200 open:px-1.5 open:pb-4 open:pt-1.5"
                        >
                            <summary
                                className="cursor-pointer list-none rounded-md bg-slate-200 px-[18px] py-[3px] text-[15px] text-slate-500 transition-colors hover:bg-slate-300 group-open/games:bg-transparent group-open/games:p-0 group-open/games:pb-1.5 group-open/games:hover:bg-transparent [&::-webkit-details-marker]:hidden"
                            >
                                See all game
                            </summary>
                            <ol
                                className="list-decimal pl-[34px] text-[13px] leading-[1.55] text-slate-500"
                            >
                                <li>EA FC26 (FIFA 26)</li>
                                <li>Grand Theft Auto V (GTA V)</li>
                                <li>Minecraft</li>
                                <li>Need For Speed Unbound</li>
                            </ol>
                        </details>
                        <div className="mt-auto pt-6">
                            <a
                                href="/pages/order-form.php?unit=ps4"
                                data-order
                                data-order-unit="ps4"
                                className={`${actionButtonBaseClassName} w-full border-transparent bg-indigo-500 text-white`}
                            >
                                Choose &amp; Rent
                            </a>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}

function FeatureItem({ children }) {
    return (
        <li className="flex items-start gap-2">
            <svg
                aria-hidden="true"
                className="mt-[3px] size-[18px] shrink-0 text-green-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="12" cy="12" r="10" />
                <path d="m8 12 3 3 5-6" />
            </svg>
            <span>{children}</span>
        </li>
    );
}