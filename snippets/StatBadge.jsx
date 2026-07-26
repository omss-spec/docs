export const StatBadge = ({ value, label }) => (
    <div className="flex flex-col items-center gap-1">
        <span className="text-3xl font-bold text-blue-600 dark:text-blue-400 tabular-nums">{value}</span>
        <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">{label}</span>
    </div>
);