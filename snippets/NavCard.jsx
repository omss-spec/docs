export const NavCard = ({ title, description, href, badge }) => (
    <a
        href={href}
        {...href.startsWith('http://') || href.startsWith('https://') ? { target: '_blank', rel: 'noopener noreferrer' } : {}}
        className="group flex flex-col gap-2 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/10 no-underline"
    >
        <div className="flex items-center justify-between">
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 text-base group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{title}</h3>
            {badge && <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 font-medium">{badge}</span>}
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{description}</p>
        <span className="text-blue-600 dark:text-blue-400 text-sm font-medium mt-1 group-hover:underline">Explore ➤</span>
    </a>
);
