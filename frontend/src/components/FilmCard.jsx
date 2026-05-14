export default function FilmCard({
  tag,
  title,
  badges,
  actions,
  description,
  imgSrc,
}) {
  return (
    <div className="flex-none w-[450px] group cursor-pointer relative overflow-hidden">
      <div className="aspect-[16/9] w-full relative">
        <img
          src={imgSrc}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 cinematic-gradient opacity-80"></div>
        <div className="absolute bottom-6 left-6 right-6">
          <span className="font-label-caps text-[10px] text-secondary tracking-widest block mb-2">
            {tag}
          </span>
          <h3 className="font-headline-md text-title-sm mb-1">{title}</h3>
          {badges && (
            <div className="flex items-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {badges.map((b, i) => (
                <span
                  key={i}
                  className="font-label-caps text-[10px] text-on-surface-variant border border-secondary/30 px-2 py-0.5"
                >
                  {b}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="absolute inset-0 bg-primary-container/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-6 backdrop-blur-sm">
          {actions &&
            actions.map((action, i) => (
              <button
                key={i}
                type="button"
                onClick={action.onClick}
                className="flex flex-col items-center space-y-2 hover:text-secondary transition-colors"
                aria-label={`${action.label} for ${title}`}
              >
                <span className="material-symbols-outlined text-4xl">
                  {action.icon}
                </span>
                <span className="font-label-caps text-[10px]">
                  {action.label}
                </span>
              </button>
            ))}
        </div>
      </div>
      <div className="mt-4 border-l border-secondary/20 pl-4 py-2">
        <p className="text-footnote font-footnote text-on-surface-variant line-clamp-2">
          {description}
        </p>
      </div>
    </div>
  );
}
