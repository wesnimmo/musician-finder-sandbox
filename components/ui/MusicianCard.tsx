export type MusicianCardProps = {
  displayName: string;
  age: number | null;
  genre: string;
  city: string;
  instrument: string;
  availability: string;
};

export function MusicianCard({
  displayName,
  age,
  genre,
  city,
  instrument,
  availability,
}: MusicianCardProps) {
  return (
    <article
      aria-label={
        age == null
          ? `${displayName}, ${instrument}`
          : `${displayName}, ${age}, ${instrument}`
      }
      className="flex w-60 flex-col gap-0.5 overflow-hidden rounded-xl border border-border bg-surface font-sans"
    >
      <div className="flex flex-col">
        <div className="relative h-41.5 w-full rounded-t-xl bg-placeholder">
          <p className="absolute right-0 top-0 rounded-tr-xl bg-surface/80 p-1 text-right text-xs font-medium leading-4 text-white">
            {age == null ? displayName : `${displayName} ${age}`}
          </p>
        </div>
        <p className="flex h-6 w-27.25 items-center justify-end bg-surface-brand p-0.5 font-display text-xl font-extrabold leading-6 text-white">
          {genre}
        </p>
      </div>

      <h3 className="px-1.75 font-display text-xl font-extrabold leading-6 text-white">
        {instrument}
      </h3>

      <div className="flex flex-col pb-1.25">
        <p className="px-1.75 text-sm font-normal leading-5 text-white">
          {city}
        </p>
        <div className="flex items-center justify-between px-1.75 pt-3">
          <p className="text-xs font-medium leading-4 text-success-500">
            {availability}
          </p>
        </div>
      </div>
    </article>
  );
}
