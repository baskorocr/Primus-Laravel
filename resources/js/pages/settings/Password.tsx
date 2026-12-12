import { Form, Link } from '@inertiajs/react';
import { useState } from 'react';
import type { ComponentType, ReactNode } from 'react';

import { PasswordField, PrimaryButton } from '@/components/form';
import { CheckCircleIcon, DevicesIcon, LockIcon, ShieldCheckIcon } from '@/components/icons';
import AppLayout from '@/layouts/AppLayout';

type IconComponent = ComponentType<{ className?: string }>;

const card = 'rounded-3xl border border-border/60 bg-card/80 shadow-sm backdrop-blur';

const strengthLevels = [
    { label: 'Too weak', bar: 'bg-red-500', text: 'text-red-600 dark:text-red-400' },
    { label: 'Weak', bar: 'bg-orange-500', text: 'text-orange-600 dark:text-orange-400' },
    { label: 'Fair', bar: 'bg-amber-500', text: 'text-amber-600 dark:text-amber-400' },
    { label: 'Good', bar: 'bg-lime-500', text: 'text-lime-600 dark:text-lime-400' },
    { label: 'Strong', bar: 'bg-emerald-500', text: 'text-emerald-600 dark:text-emerald-400' },
];

export default function Password() {
    const [password, setPassword] = useState('');
    const [confirmation, setConfirmation] = useState('');

    const clear = () => {
        setPassword('');
        setConfirmation('');
    };

    const requirements = [
        { label: 'At least 8 characters', met: password.length >= 8 },
        { label: 'Upper and lowercase letters', met: /[a-z]/.test(password) && /[A-Z]/.test(password) },
        { label: 'At least one number', met: /\d/.test(password) },
        { label: 'At least one symbol', met: /[^A-Za-z0-9]/.test(password) },
    ];

    return (
        <AppLayout title="Change password">
            <header className="flex items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-violet-600 text-white shadow-lg shadow-primary/25 sm:size-14">
                    <LockIcon className="size-5 sm:size-6" />
                </span>
                <div>
                    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
                        <Link href="/dashboard" className="transition-colors hover:text-foreground">
                            Dashboard
                        </Link>
                        <span className="mx-2" aria-hidden="true">
                            /
                        </span>
                        <span className="text-foreground">Change password</span>
                    </nav>
                    <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Change password</h1>
                </div>
            </header>

            <div className="mt-8 grid items-start gap-6 xl:grid-cols-12">
                <section
                    className={`${card} transition duration-500 ease-out starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none xl:col-span-7`}
                >
                    <Form
                        action="/settings/password"
                        method="put"
                        resetOnSuccess
                        resetOnError
                        onSuccess={clear}
                        onError={clear}
                        options={{ preserveScroll: true }}
                    >
                        {({ errors, processing }) => (
                            <>
                                <div className="border-b border-border/60 px-6 py-5 sm:px-8">
                                    <h2 className="text-lg font-semibold">Update your password</h2>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Confirm your current password, then choose a new one.
                                    </p>
                                </div>

                                <div className="grid gap-8 px-6 py-6 sm:px-8 md:grid-cols-2">
                                    <div className="flex flex-col gap-5">
                                        <PasswordField
                                            label="Current password"
                                            name="current_password"
                                            autoComplete="current-password"
                                            required
                                            error={errors.current_password}
                                        />
                                        <PasswordField
                                            label="New password"
                                            name="password"
                                            autoComplete="new-password"
                                            required
                                            onChange={(event) => setPassword(event.target.value)}
                                            error={errors.password}
                                        />
                                        <PasswordField
                                            label="Confirm new password"
                                            name="password_confirmation"
                                            autoComplete="new-password"
                                            required
                                            onChange={(event) => setConfirmation(event.target.value)}
                                            error={errors.password_confirmation}
                                        />
                                    </div>

                                    <div className="flex flex-col gap-5 rounded-2xl bg-muted/50 p-5">
                                        <div>
                                            <p className="text-sm font-semibold">Password strength</p>
                                            <div className="mt-3">
                                                <StrengthMeter password={password} />
                                            </div>
                                        </div>

                                        <div className="h-px bg-border/60" />

                                        <ul className="flex flex-col gap-3">
                                            {requirements.map((requirement) => (
                                                <Requirement key={requirement.label} met={requirement.met}>
                                                    {requirement.label}
                                                </Requirement>
                                            ))}
                                            <Requirement met={confirmation !== '' && confirmation === password}>
                                                Passwords match
                                            </Requirement>
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex flex-col-reverse gap-3 rounded-b-3xl border-t border-border/60 bg-muted/40 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                                    <p className="text-sm text-muted-foreground">
                                        You&apos;ll stay signed in on this device.
                                    </p>
                                    <PrimaryButton type="submit" processing={processing}>
                                        {processing ? 'Saving…' : 'Update password'}
                                    </PrimaryButton>
                                </div>
                            </>
                        )}
                    </Form>
                </section>

                <aside className="grid gap-6 transition delay-100 duration-500 ease-out starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none md:grid-cols-2 xl:col-span-5 xl:grid-cols-1">
                    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-indigo-600 to-violet-600 p-6 text-white shadow-lg shadow-primary/20">
                        <div
                            aria-hidden="true"
                            className="absolute -top-12 -right-12 size-40 rounded-full bg-white/10 blur-2xl"
                        />
                        <ShieldCheckIcon className="relative size-8 text-blue-100" />
                        <h2 className="relative mt-4 text-lg font-semibold">Make it hard to guess</h2>
                        <p className="relative mt-2 text-sm leading-relaxed text-blue-100">
                            A passphrase of four or more random words is long, strong, and easier to remember than a
                            jumble of symbols.
                        </p>
                    </section>

                    <section className={`${card} p-6`}>
                        <h2 className="font-semibold">What happens next</h2>
                        <ol className="mt-4 flex flex-col gap-4">
                            <Step icon={LockIcon} title="Your password is updated">
                                Use the new password the next time you log in.
                            </Step>
                            <Step icon={DevicesIcon} title="Other devices are signed out">
                                Anyone using your old password loses access right away.
                            </Step>
                            <Step icon={CheckCircleIcon} title="You stay signed in here">
                                No need to log in again on this device.
                            </Step>
                        </ol>
                    </section>
                </aside>
            </div>
        </AppLayout>
    );
}

function StrengthMeter({ password }: { password: string }) {
    const score = passwordScore(password);
    const level = strengthLevels[score];

    return (
        <div aria-live="polite">
            <div className="flex gap-1.5" aria-hidden="true">
                {[1, 2, 3, 4].map((step) => (
                    <div key={step} className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                            className={`h-full rounded-full transition-all duration-300 motion-reduce:transition-none ${
                                password && Math.max(score, 1) >= step ? `w-full ${level.bar}` : 'w-0'
                            }`}
                        />
                    </div>
                ))}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
                Strength:{' '}
                <span className={`font-semibold ${password ? level.text : ''}`}>
                    {password ? level.label : 'Start typing'}
                </span>
            </p>
        </div>
    );
}

function Requirement({ met, children }: { met: boolean; children: ReactNode }) {
    return (
        <li
            className={`flex items-center gap-2 text-sm transition-colors duration-200 ${
                met ? 'text-success' : 'text-muted-foreground'
            }`}
        >
            {met ? (
                <CheckCircleIcon className="size-4 shrink-0" />
            ) : (
                <span className="size-4 shrink-0 rounded-full border-2 border-current opacity-50" aria-hidden="true" />
            )}
            {children}
            <span className="sr-only">{met ? '(met)' : '(not met)'}</span>
        </li>
    );
}

function Step({ icon: Icon, title, children }: { icon: IconComponent; title: string; children: ReactNode }) {
    return (
        <li className="flex gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-link">
                <Icon className="size-4" />
            </span>
            <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{children}</p>
            </div>
        </li>
    );
}

function passwordScore(password: string) {
    if (password.length < 8) {
        return 0;
    }

    const variety = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((pattern) => pattern.test(password)).length;
    const lengthBonus = password.length >= 12 ? 1 : 0;

    return Math.min(4, Math.max(1, variety - 1 + lengthBonus));
}
