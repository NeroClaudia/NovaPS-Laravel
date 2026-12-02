export default function KonsolIndex() {
    return (
        <main className="min-h-screen bg-slate-950 px-6 py-12 text-slate-100">
            <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-3xl flex-col justify-center gap-6">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                    NovaPS · Development check
                </p>

                <div className="space-y-3">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                        Laravel + React is running
                    </h1>
                    <p className="max-w-xl text-lg leading-8 text-slate-300">
                        If you can see this page, the React page is rendering through Inertia.
                    </p>
                </div>

                <section className="flex items-start gap-4 rounded-2xl border border-slate-700 bg-slate-900 p-6">
                    <span
                        aria-hidden="true"
                        className="mt-1.5 size-3 shrink-0 rounded-full bg-emerald-400"
                    />
                    <div className="space-y-1">
                        <h2 className="font-semibold text-white">Frontend mounted</h2>
                        <p className="text-sm leading-6 text-slate-400">
                            This is a temporary page for checking the Laravel, Inertia, and React setup.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}