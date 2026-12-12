import { useSyncExternalStore } from 'react';

export type Appearance = 'light' | 'dark' | 'system';

const storageKey = 'appearance';
const listeners = new Set<() => void>();

export function useAppearance() {
    const appearance = useSyncExternalStore(subscribe, readAppearance, () => 'system' as const);
    const dark = useSyncExternalStore(subscribe, isDark, () => false);

    return { appearance, dark, setAppearance };
}

export function setAppearance(appearance: Appearance) {
    try {
        localStorage.setItem(storageKey, appearance);
    } catch {
        // Storage can be unavailable in private windows; the choice still applies until reload...
    }

    applyAppearance(appearance);
    listeners.forEach((listener) => listener());
}

function applyAppearance(appearance: Appearance) {
    const dark = appearance === 'dark' || (appearance === 'system' && systemPrefersDark());

    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
}

function readAppearance(): Appearance {
    try {
        const stored = localStorage.getItem(storageKey);

        return stored === 'light' || stored === 'dark' ? stored : 'system';
    } catch {
        return 'system';
    }
}

function isDark() {
    return document.documentElement.classList.contains('dark');
}

function systemPrefersDark() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function subscribe(listener: () => void) {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = () => {
        applyAppearance(readAppearance());
        listener();
    };

    listeners.add(listener);
    media.addEventListener('change', onSystemChange);

    return () => {
        listeners.delete(listener);
        media.removeEventListener('change', onSystemChange);
    };
}
