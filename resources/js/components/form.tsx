import { useState } from 'react';
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';

import { EyeIcon, EyeOffIcon } from '@/components/icons';

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    name: string;
    error?: string;
    hint?: ReactNode;
}

const inputClass =
    'block w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-[15px] text-foreground shadow-xs transition-colors duration-150 placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/15 focus:outline-none aria-invalid:border-destructive aria-invalid:focus:ring-destructive/15';

export function Field({ label, name, error, hint, ...input }: FieldProps) {
    return (
        <FieldShell label={label} name={name} error={error} hint={hint}>
            <input
                id={name}
                name={name}
                aria-invalid={error ? true : undefined}
                aria-describedby={describedBy(name, error, hint)}
                className={inputClass}
                {...input}
            />
        </FieldShell>
    );
}

export function PasswordField({ label, name, error, hint, ...input }: Omit<FieldProps, 'type'>) {
    const [visible, setVisible] = useState(false);

    return (
        <FieldShell label={label} name={name} error={error} hint={hint}>
            <div className="relative">
                <input
                    id={name}
                    name={name}
                    type={visible ? 'text' : 'password'}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={describedBy(name, error, hint)}
                    className={`${inputClass} pr-12`}
                    {...input}
                />
                <button
                    type="button"
                    onClick={() => setVisible((visible) => !visible)}
                    aria-label={visible ? 'Hide password' : 'Show password'}
                    aria-pressed={visible}
                    className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center rounded-r-xl text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                    {visible ? <EyeOffIcon className="size-[18px]" /> : <EyeIcon className="size-[18px]" />}
                </button>
            </div>
        </FieldShell>
    );
}

export function Checkbox({ label, name }: { label: string; name: string }) {
    return (
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-foreground select-none">
            <input
                type="checkbox"
                name={name}
                className="size-4 cursor-pointer rounded border-input accent-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            />
            {label}
        </label>
    );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    processing?: boolean;
}

export function PrimaryButton({ processing = false, disabled, className = '', children, ...button }: ButtonProps) {
    return (
        <button
            disabled={disabled ?? processing}
            className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-[15px] font-semibold text-primary-foreground shadow-sm shadow-primary/25 transition duration-150 hover:bg-primary-hover focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:outline-none active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none ${className}`}
            {...button}
        >
            {processing && <Spinner />}
            {children}
        </button>
    );
}

function FieldShell({ label, name, error, hint, children }: Omit<FieldProps, 'children'> & { children: ReactNode }) {
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={name} className="text-sm font-medium text-foreground">
                {label}
            </label>
            {children}
            {error ? (
                <p id={`${name}-error`} className="text-sm text-destructive">
                    {error}
                </p>
            ) : (
                hint && (
                    <p id={`${name}-hint`} className="text-sm text-muted-foreground">
                        {hint}
                    </p>
                )
            )}
        </div>
    );
}

function describedBy(name: string, error?: string, hint?: ReactNode) {
    if (error) {
        return `${name}-error`;
    }

    return hint ? `${name}-hint` : undefined;
}

function Spinner() {
    return (
        <svg
            className="size-4 animate-spin motion-reduce:animate-none"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
            <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
    );
}
