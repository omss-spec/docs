export const FeatureCard = ({ icon, title, description }) => (
    <div className="group flex flex-col gap-3 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/10">
        <div className="text-2xl">{icon}</div>
        <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 text-base">{title}</h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{description}</p>
    </div>
);
