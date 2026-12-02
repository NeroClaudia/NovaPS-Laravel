const actionButtonBaseClassName = 'inline-block cursor-pointer rounded-md border px-8 py-3 text-center text-lg font-medium transition-all duration-150 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:brightness-110 active:translate-y-0 active:scale-95 active:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400';

export default function HeroSection() {
    return(
        <section className="bg-indigo-950 py-16 text-white sm:py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)]">
                    <div>
                        <h1 className="mb-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
                            Rent your PS now,
                            <br />
                            And Enjoy the Game!
                        </h1>

                        <p className="mb-6 max-w-2xl text-lg leading-8 text-indigo-100">
                            NovaPS is a PlayStation rental shop that offers PS3 and PS4 consoles
                            and has a large selection of games you can play with friends.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a
                                href="#units"
                                className={`${actionButtonBaseClassName} border-transparent bg-cyan-400 text-slate-900`}
                            >
                                Order Now
                            </a>
                            <a
                                href="#steps"
                                className={`${actionButtonBaseClassName} border-white bg-transparent text-white hover:bg-white/10`}
                            >
                                How to order
                            </a>
                        </div>
                    </div>

                    <aside className="rounded-2xl bg-white p-3 text-slate-900 shadow-xl">
                        <iframe
                            title="Sewa.Psmalang Store Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.649629990741!2d112.60829389999999!3d-7.9316133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e78830045c8b25d%3A0x98cace39ba6d2244!2sSewa.Psmalang%20By%20MODERATE%20ENTERTAIN!5e0!3m2!1sid!2sid!4v1795484241743!5m2!1sid!2sid"
                            className="block h-56 w-full rounded-xl border-0"
                            loading="lazy"
                            allowFullScreen
                            referrerPolicy="strict-origin-when-cross-origin"
                        />

                        <div className="px-2 pb-2 pt-4">
                            <h2 className="font-display text-lg font-bold">Our Location</h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Sewa.Psmalang By MODERATE ENTERTAIN
                            </p>
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=Sewa.Psmalang%20By%20MODERATE%20ENTERTAIN"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 block rounded-lg bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
                            >
                                Get Directions
                            </a>
                        </div>
                    </aside>
                </div>
            </section>
    );
}