import { Head, Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { AppearanceToggle } from '@/components/appearance';
import { CheckCircleIcon } from '@/components/icons';

interface Props {
    title: string;
    description: string;
    footer: ReactNode;
    children: ReactNode;
}

const highlights = ['Fast, memory-safe Rust backend', 'Secure sessions out of the box', 'React and Inertia frontend'];

export default function AuthLayout({ title, description, footer, children }: Props) {
    const { name } = usePage().props;

    return (
        <>
            <Head title={title} />

            <div className="grid min-h-screen bg-background font-sans text-foreground antialiased lg:grid-cols-2">
                <aside className="relative hidden overflow-hidden bg-gradient-to-br from-primary via-indigo-600 to-violet-700 p-12 text-white lg:flex lg:flex-col">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.07)_1px,transparent_1px)] mask-[radial-gradient(ellipse_at_top_left,black,transparent_70%)] bg-size-[40px_40px]"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute -right-24 -bottom-24 size-96 rounded-full bg-white/10 blur-3xl"
                    />

                    <Link href="/" className="relative flex items-center gap-2.5 self-start rounded-lg">
                        <span className="flex size-9 items-center justify-center rounded-xl bg-white/15 font-bold ring-1 ring-white/25 backdrop-blur">
                            {name.charAt(0)}
                        </span>
                        <span className="text-lg font-semibold tracking-tight">{name}</span>
                    </Link>

                    <div className="relative mt-auto max-w-md">
                        <h2 className="text-4xl leading-tight font-bold tracking-tight">
                            Build something great, faster.
                        </h2>
                        <p className="mt-4 text-lg text-blue-100">
                            Everything you need to start your next application, ready from day one.
                        </p>

                        <ul className="mt-8 flex flex-col gap-3">
                            {highlights.map((highlight) => (
                                <li key={highlight} className="flex items-center gap-3 text-blue-50">
                                    <CheckCircleIcon className="size-5 text-blue-200" />
                                    {highlight}
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>

                <main className="relative flex flex-col items-center justify-center px-5 py-12 sm:px-8">
                    <div className="absolute top-5 right-5 sm:top-6 sm:right-6">
                        <AppearanceToggle className="border border-border/60 bg-card/70 shadow-sm backdrop-blur" />
                    </div>

                    <div className="w-full max-w-sm transition duration-500 ease-out starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none">
                        <Link href="/" className="mb-10 flex items-center gap-2.5 lg:hidden">
                            <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-indigo-500 font-bold text-white shadow-sm shadow-primary/30">
                                {name.charAt(0)}
                            </span>
                            <span className="text-lg font-semibold tracking-tight">{name}</span>
                        </Link>

                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
                        <p className="mt-2 text-muted-foreground">{description}</p>

                        <div className="mt-8">{children}</div>

                        <p className="mt-8 text-center text-sm text-muted-foreground">{footer}</p>
                    </div>
                </main>
            </div>
        </>
    );
}

export function AuthLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <Link
            href={href}
            className="rounded font-semibold text-link underline-offset-4 transition-colors hover:underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
            {children}
        </Link>
    );
}
