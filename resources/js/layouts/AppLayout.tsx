import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import type { ComponentType, ReactNode } from 'react';

import { AppearanceTabs, AppearanceToggle } from '@/components/appearance';
import { Avatar } from '@/components/avatar';
import {
    ChevronDownIcon,
    CloseIcon,
    DashboardIcon,
    LockIcon,
    LogOutIcon,
    MenuIcon,
    ShieldCheckIcon,
} from '@/components/icons';
import type { User } from '@/types';

interface Props {
    title: string;
    children: ReactNode;
}

interface NavItem {
    label: string;
    href: string;
    icon: ComponentType<{ className?: string }>;
}

const navigation: { heading: string; items: NavItem[] }[] = [
    { heading: 'Overview', items: [{ label: 'Dashboard', href: '/dashboard', icon: DashboardIcon }] },
    { heading: 'Account', items: [{ label: 'Change password', href: '/settings/password', icon: LockIcon }] },
];

export default function AppLayout({ title, children }: Props) {
    const { auth } = usePage().props;
    const [drawerOpen, setDrawerOpen] = useState(false);

    useEffect(() => router.on('navigate', () => setDrawerOpen(false)), []);

    useEffect(() => {
        if (!drawerOpen) {
            return;
        }

        const close = (event: KeyboardEvent) => event.key === 'Escape' && setDrawerOpen(false);
        document.addEventListener('keydown', close);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', close);
            document.body.style.overflow = '';
        };
    }, [drawerOpen]);

    return (
        <>
            <Head title={title} />

            <div className="relative min-h-screen bg-background font-sans text-foreground antialiased">
                <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
                    <div className="absolute -top-40 left-1/3 size-[36rem] rounded-full bg-primary/10 blur-3xl dark:bg-primary/15" />
                    <div className="absolute top-1/2 -right-40 size-[28rem] rounded-full bg-violet-500/10 blur-3xl" />
                </div>

                <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 p-3 lg:block">
                    <div className="h-full rounded-3xl border border-border/60 bg-card/80 shadow-sm backdrop-blur-xl">
                        <Sidebar />
                    </div>
                </aside>

                {drawerOpen && (
                    <div
                        className="fixed inset-0 z-40 lg:hidden"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Navigation"
                    >
                        <div
                            className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm transition-opacity duration-200 starting:opacity-0"
                            onClick={() => setDrawerOpen(false)}
                        />
                        <aside className="absolute inset-y-2 left-2 w-72 max-w-[85vw] rounded-3xl bg-card shadow-2xl transition-transform duration-200 ease-out starting:-translate-x-[110%] motion-reduce:transition-none">
                            <button
                                type="button"
                                onClick={() => setDrawerOpen(false)}
                                aria-label="Close navigation"
                                className="absolute top-3.5 right-3 flex size-10 cursor-pointer items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                            >
                                <CloseIcon />
                            </button>
                            <Sidebar />
                        </aside>
                    </div>
                )}

                <div className="relative lg:pl-72">
                    <header className="sticky top-0 z-20 px-3 pt-3 lg:pl-0">
                        <div className="flex h-14 items-center gap-2 rounded-2xl border border-border/60 bg-card/70 px-3 shadow-sm backdrop-blur-xl sm:px-4">
                            <button
                                type="button"
                                onClick={() => setDrawerOpen(true)}
                                aria-label="Open navigation"
                                aria-expanded={drawerOpen}
                                className="-ml-1.5 flex size-10 cursor-pointer items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none lg:hidden"
                            >
                                <MenuIcon />
                            </button>

                            <p className="truncate text-sm font-medium text-muted-foreground">{title}</p>

                            <div className="ml-auto flex items-center gap-1.5">
                                <AppearanceToggle />
                                {auth.user && <ProfileMenu user={auth.user} />}
                            </div>
                        </div>
                    </header>

                    <main className="w-full px-3 py-6 sm:py-8 lg:pr-3 lg:pl-0">{children}</main>
                </div>

                <Toast />
            </div>
        </>
    );
}

function Sidebar() {
    const { name } = usePage().props;
    const { url } = usePage();

    return (
        <div className="flex h-full flex-col">
            <div className="flex h-16 items-center gap-3 px-5">
                <Link
                    href="/dashboard"
                    className="flex items-center gap-2.5 rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-indigo-500 text-sm font-bold text-white shadow-sm shadow-primary/30">
                        {name.charAt(0)}
                    </span>
                    <span className="font-semibold tracking-tight">{name}</span>
                </Link>
            </div>

            <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-4" aria-label="Main">
                {navigation.map((section) => (
                    <div key={section.heading}>
                        <p className="px-3 pb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                            {section.heading}
                        </p>
                        <ul className="flex flex-col gap-1">
                            {section.items.map((item) => {
                                const active = url.startsWith(item.href);

                                return (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            aria-current={active ? 'page' : undefined}
                                            className={`group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                                                active
                                                    ? 'bg-gradient-to-r from-primary to-indigo-500 text-white shadow-md shadow-primary/25'
                                                    : 'text-muted-foreground hover:translate-x-0.5 hover:bg-muted hover:text-foreground motion-reduce:hover:translate-x-0'
                                            }`}
                                        >
                                            <item.icon
                                                className={`size-[18px] ${active ? '' : 'text-muted-foreground group-hover:text-foreground'}`}
                                            />
                                            {item.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </nav>

            <div className="m-3 rounded-2xl bg-gradient-to-br from-primary-soft to-violet-500/10 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold">
                    <ShieldCheckIcon className="size-[18px] text-link" />
                    Keep your account safe
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Use a long, unique password and change it regularly.
                </p>
            </div>
        </div>
    );
}

function ProfileMenu({ user }: { user: User }) {
    const [open, setOpen] = useState(false);
    const container = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);

    useEffect(() => router.on('navigate', () => setOpen(false)), []);

    useEffect(() => {
        if (!open) {
            return;
        }

        const closeOnOutsideClick = (event: MouseEvent) => {
            if (!container.current?.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setOpen(false);
                trigger.current?.focus();
            }
        };

        document.addEventListener('mousedown', closeOnOutsideClick);
        document.addEventListener('keydown', closeOnEscape);

        return () => {
            document.removeEventListener('mousedown', closeOnOutsideClick);
            document.removeEventListener('keydown', closeOnEscape);
        };
    }, [open]);

    return (
        <div ref={container} className="relative">
            <button
                ref={trigger}
                type="button"
                onClick={() => setOpen((open) => !open)}
                aria-expanded={open}
                aria-controls="profile-menu"
                className="flex cursor-pointer items-center gap-2.5 rounded-full py-1 pr-2 pl-1 transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none sm:pr-3"
            >
                <Avatar name={user.name} />
                <span className="hidden max-w-40 truncate text-sm font-medium sm:block">{user.name}</span>
                <ChevronDownIcon
                    className={`size-4 text-muted-foreground transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                />
                <span className="sr-only">Open profile menu</span>
            </button>

            {open && (
                <div
                    id="profile-menu"
                    className="absolute right-0 mt-2 w-72 origin-top-right rounded-2xl border border-border bg-card p-1.5 shadow-xl shadow-slate-900/10 transition duration-150 ease-out starting:scale-95 starting:opacity-0 motion-reduce:transition-none"
                >
                    <div className="flex items-center gap-3 px-3 py-3">
                        <Avatar name={user.name} size="md" />
                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold">{user.name}</p>
                            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                        </div>
                    </div>

                    <div className="my-1 h-px bg-border" />

                    <div className="px-2 py-2">
                        <p className="px-1 pb-2 text-xs font-medium text-muted-foreground">Appearance</p>
                        <AppearanceTabs />
                    </div>

                    <div className="my-1 h-px bg-border" />

                    <Link
                        href="/settings/password"
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
                    >
                        <LockIcon className="size-[18px] text-muted-foreground" />
                        Change password
                    </Link>
                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10 focus-visible:bg-destructive/10 focus-visible:outline-none"
                    >
                        <LogOutIcon className="size-[18px]" />
                        Log out
                    </Link>
                </div>
            )}
        </div>
    );
}

function Toast() {
    const { flash } = usePage();
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        if (typeof flash.toast !== 'string') {
            return;
        }

        setMessage(flash.toast);
        const timer = setTimeout(() => setMessage(null), 4000);

        return () => clearTimeout(timer);
    }, [flash]);

    return (
        <div
            aria-live="polite"
            className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex justify-end sm:inset-x-6"
        >
            {message && (
                <div
                    role="status"
                    className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium shadow-xl shadow-slate-900/10 transition duration-200 ease-out starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none"
                >
                    <span className="flex size-7 items-center justify-center rounded-full bg-success-soft text-success">
                        <ShieldCheckIcon className="size-4" />
                    </span>
                    {message}
                    <button
                        type="button"
                        onClick={() => setMessage(null)}
                        aria-label="Dismiss notification"
                        className="-mr-1 flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        <CloseIcon className="size-4" />
                    </button>
                </div>
            )}
        </div>
    );
}
