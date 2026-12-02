import { Link } from '@inertiajs/react';

export default function BackButton({ backUrl = '/', label = 'Back' }) {
    return (
        <Link
            href={backUrl}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600"
        >
            <svg
                className="size-[18px] shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="m12 19-7-7 7-7" />
                <path d="M5 12h14" />
            </svg>
            <span>{label}</span>
        </Link>
    );
}