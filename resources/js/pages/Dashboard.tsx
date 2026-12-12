import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { ComponentType, CSSProperties, ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import {
    ArrowRightIcon,
    ArrowUpRightIcon,
    BookIcon,
    CalendarIcon,
    DevicesIcon,
    LockIcon,
    MailIcon,
    MoonIcon,
    SunIcon,
} from '@/components/icons';
import { useAppearance } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/AppLayout';
import type { User } from '@/types';

type IconComponent = ComponentType<{ className?: string }>;

const card = 'rounded-3xl border border-border/60 bg-card/80 shadow-sm backdrop-blur';

const tones = {
    blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    emerald: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    violet: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
};

export default function Dashboard() {
    const user = usePage().props.auth.user;

    if (!user) {
        return null;
    }

    return (
        <AppLayout title="Dashboard">
            <div className="flex flex-col gap-6">
                <Reveal>
                    <Hero user={user} />
                </Reveal>

                <div className="grid gap-6 lg:grid-cols-3 2xl:grid-cols-4">
                    <Reveal delay={80} className="lg:row-span-2">
                        <ProfileCard user={user} />
                    </Reveal>
                    <Reveal delay={160} className="lg:col-span-2 2xl:col-span-3">
                        <SecurityCard user={user} />
                    </Reveal>
                    <Reveal delay={240} className="lg:col-span-2 2xl:col-span-3">
                        <QuickActions />
                    </Reveal>
                </div>
            </div>
        </AppLayout>
    );
}

function Hero({ user }: { user: User }) {
    const greeting = useGreeting();

    return (
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-indigo-600 to-violet-600 p-6 text-white shadow-lg shadow-primary/20 sm:p-8">
            <div aria-hidden="true" className="absolute -top-16 -right-10 size-64 rounded-full bg-white/10 blur-2xl" />
            <div
                aria-hidden="true"
                className="absolute -bottom-24 left-1/4 size-72 rounded-full bg-violet-300/20 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.12)_1px,transparent_1px)] mask-[linear-gradient(to_left,black,transparent_60%)] bg-size-[18px_18px]"
            />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium ring-1 ring-white/20 backdrop-blur">
                        <span className="size-1.5 animate-pulse rounded-full bg-emerald-300 motion-reduce:animate-none" />
                        Signed in
                    </p>
                    <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                        {greeting}, {user.name.split(/\s+/)[0]}
                    </h1>
                    <p className="mt-2 max-w-md text-blue-100">
                        Everything about your account, in one place. Have a productive day.
                    </p>
                </div>

                <Link
                    href="/settings/password"
                    className="group inline-flex items-center justify-center gap-2 self-start rounded-2xl bg-white px-4 py-2.5 text-sm font-semibold text-indigo-700 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-4 focus-visible:ring-white/40 focus-visible:outline-none motion-reduce:hover:translate-y-0 sm:self-center"
                >
                    <LockIcon className="size-4" />
                    Change password
                    <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </Link>
            </div>
        </section>
    );
}

function ProfileCard({ user }: { user: User }) {
    const verified = user.email_verified_at !== null;

    return (
        <section className={`${card} flex h-full flex-col p-6`}>
            <div className="flex flex-col items-center text-center">
                <div className="rounded-full bg-gradient-to-br from-primary/30 to-violet-500/30 p-1">
                    <Avatar name={user.name} size="xl" className="ring-4 ring-card" />
                </div>
                <h2 className="mt-4 text-lg font-semibold">{user.name}</h2>
                <p className="mt-0.5 max-w-full truncate text-sm text-muted-foreground" title={user.email}>
                    {user.email}
                </p>
                <div className="mt-3">
                    {verified ? <Badge tone="success">Verified</Badge> : <Badge tone="warning">Not verified</Badge>}
                </div>
            </div>

            <dl className="mt-6 flex flex-col gap-3 border-t border-border/60 pt-6 text-sm">
                <DetailRow icon={CalendarIcon} label="Member since" value={formatDate(user.created_at)} />
                <DetailRow icon={MailIcon} label="Login email" value={user.email} />
            </dl>
        </section>
    );
}

function SecurityCard({ user }: { user: User }) {
    const verified = user.email_verified_at !== null;

    return (
        <section className={`${card} p-6`}>
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="font-semibold">Account security</h2>
                    <p className="mt-1 text-sm text-muted-foreground">A quick look at how your account is protected.</p>
                </div>
            </div>

            <ul className="mt-5 flex flex-col gap-2">
                <SecurityRow
                    icon={MailIcon}
                    tone={verified ? 'emerald' : 'amber'}
                    title="Email verification"
                    description={
                        verified ? 'Your email address is confirmed.' : 'Your email address is not confirmed yet.'
                    }
                    aside={verified ? <Badge tone="success">Done</Badge> : <Badge tone="warning">Pending</Badge>}
                />
                <SecurityRow
                    icon={LockIcon}
                    tone="blue"
                    title="Password"
                    description="Use a long, unique password you don't use anywhere else."
                    aside={
                        <Link
                            href="/settings/password"
                            className="rounded-xl px-3 py-1.5 text-sm font-semibold text-link transition-colors hover:bg-primary-soft focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                        >
                            Update
                        </Link>
                    }
                />
                <SecurityRow
                    icon={DevicesIcon}
                    tone="violet"
                    title="Other devices"
                    description="Changing your password signs you out everywhere else."
                />
            </ul>
        </section>
    );
}

function QuickActions() {
    const { dark, setAppearance } = useAppearance();

    return (
        <section>
            <h2 className="px-1 font-semibold">Quick actions</h2>

            <div className="mt-3 grid gap-4 sm:grid-cols-3">
                <ActionTile
                    as={Link}
                    href="/settings/password"
                    icon={LockIcon}
                    tone="blue"
                    title="Change password"
                    description="Keep your account secure."
                />
                <ActionTile
                    as="button"
                    onClick={() => setAppearance(dark ? 'light' : 'dark')}
                    icon={dark ? SunIcon : MoonIcon}
                    tone="violet"
                    title={dark ? 'Light mode' : 'Dark mode'}
                    description="Switch how the app looks."
                />
                <ActionTile
                    as="a"
                    href="https://laravel.com/rust/docs"
                    target="_blank"
                    rel="noreferrer"
                    icon={BookIcon}
                    tone="amber"
                    title="Documentation"
                    description="Learn what you can build."
                    external
                />
            </div>
        </section>
    );
}

type ActionTileProps = {
    icon: IconComponent;
    tone: keyof typeof tones;
    title: string;
    description: string;
    external?: boolean;
} & (
    | { as: typeof Link; href: string }
    | { as: 'a'; href: string; target?: string; rel?: string }
    | { as: 'button'; onClick: () => void }
);

function ActionTile({ icon: Icon, tone, title, description, external = false, ...props }: ActionTileProps) {
    const className =
        'group relative flex w-full cursor-pointer flex-col items-start gap-3 rounded-3xl border border-border/60 bg-card/80 p-5 text-left shadow-sm backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0';
    const content = (
        <>
            <span className={`flex size-11 items-center justify-center rounded-2xl ${tones[tone]}`}>
                <Icon className="size-5" />
            </span>
            <span>
                <span className="block font-semibold">{title}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">{description}</span>
            </span>
            {external ? (
                <ArrowUpRightIcon className="absolute top-5 right-5 size-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            ) : (
                <ArrowRightIcon className="absolute top-5 right-5 size-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            )}
        </>
    );

    if (props.as === 'button') {
        return (
            <button type="button" onClick={props.onClick} className={className}>
                {content}
            </button>
        );
    }

    if (props.as === 'a') {
        return (
            <a href={props.href} target={props.target} rel={props.rel} className={className}>
                {content}
            </a>
        );
    }

    return (
        <Link href={props.href} className={className}>
            {content}
        </Link>
    );
}

function SecurityRow({
    icon: Icon,
    tone,
    title,
    description,
    aside,
}: {
    icon: IconComponent;
    tone: keyof typeof tones;
    title: string;
    description: string;
    aside?: ReactNode;
}) {
    return (
        <li className="flex items-center gap-4 rounded-2xl p-3 transition-colors duration-150 hover:bg-muted/60">
            <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}>
                <Icon className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-sm text-muted-foreground">{description}</p>
            </div>
            {aside && <div className="shrink-0">{aside}</div>}
        </li>
    );
}

function DetailRow({ icon: Icon, label, value }: { icon: IconComponent; label: string; value: string }) {
    return (
        <div className="flex items-center gap-3">
            <dt className="flex items-center gap-2 text-muted-foreground">
                <Icon className="size-4" />
                {label}
            </dt>
            <dd className="ml-auto truncate font-medium" title={value}>
                {value}
            </dd>
        </div>
    );
}

function Badge({ tone, children }: { tone: 'success' | 'warning'; children: ReactNode }) {
    const colors = tone === 'success' ? 'bg-success-soft text-success' : 'bg-warning-soft text-warning';

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${colors}`}>
            <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
            {children}
        </span>
    );
}

function Reveal({ delay = 0, className = '', children }: { delay?: number; className?: string; children: ReactNode }) {
    const style: CSSProperties = { transitionDelay: `${delay}ms` };

    return (
        <div
            style={style}
            className={`transition duration-500 ease-out starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none ${className}`}
        >
            {children}
        </div>
    );
}

function useGreeting() {
    const [greeting, setGreeting] = useState('Welcome back');

    useEffect(() => {
        const hour = new Date().getHours();

        setGreeting(hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening');
    }, []);

    return greeting;
}

function formatDate(value: string) {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(date);
}
