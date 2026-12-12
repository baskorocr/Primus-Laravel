const sizes = {
    sm: 'size-8 text-xs',
    md: 'size-10 text-sm',
    xl: 'size-16 text-xl',
};

export function Avatar({
    name,
    size = 'sm',
    className = '',
}: {
    name: string;
    size?: keyof typeof sizes;
    className?: string;
}) {
    const initials = name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('');

    return (
        <span
            aria-hidden="true"
            className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-indigo-500 font-semibold text-white ${sizes[size]} ${className}`}
        >
            {initials}
        </span>
    );
}
