import { MonitorIcon, MoonIcon, SunIcon } from '@/components/icons';
import { useAppearance } from '@/hooks/use-appearance';
import type { Appearance } from '@/hooks/use-appearance';

const options: { value: Appearance; label: string; icon: typeof SunIcon }[] = [
    { value: 'light', label: 'Light', icon: SunIcon },
    { value: 'dark', label: 'Dark', icon: MoonIcon },
    { value: 'system', label: 'System', icon: MonitorIcon },
];

export function AppearanceToggle({ className = '' }: { className?: string }) {
    const { dark, setAppearance } = useAppearance();

    return (
        <button
            type="button"
            onClick={() => setAppearance(dark ? 'light' : 'dark')}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`flex size-10 cursor-pointer items-center justify-center rounded-xl text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${className}`}
        >
            <span className="relative flex size-5 items-center justify-center">
                <SunIcon className="size-5 scale-100 rotate-0 transition-transform duration-300 motion-reduce:transition-none dark:scale-0 dark:-rotate-90" />
                <MoonIcon className="absolute inset-0 size-5 scale-0 rotate-90 transition-transform duration-300 motion-reduce:transition-none dark:scale-100 dark:rotate-0" />
            </span>
        </button>
    );
}

export function AppearanceTabs() {
    const { appearance, setAppearance } = useAppearance();

    return (
        <div role="radiogroup" aria-label="Appearance" className="grid grid-cols-3 gap-1 rounded-xl bg-muted p-1">
            {options.map(({ value, label, icon: Icon }) => {
                const selected = appearance === value;

                return (
                    <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setAppearance(value)}
                        className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                            selected
                                ? 'bg-card text-foreground shadow-sm'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        <Icon className="size-3.5" />
                        {label}
                    </button>
                );
            })}
        </div>
    );
}
