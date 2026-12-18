export type MusicianCardProps = {
  displayName: string
  age: number
  genre: string
  city: string
  instrument: string
  availability: string
}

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
      aria-label={`${displayName}, ${age}, ${instrument}`}
      className="flex w-60 flex-col gap-0.5 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 font-sans"
    >
      <div className="flex flex-col">
        <div className="relative h-41.5 rounded-t-xl bg-zinc-500">
          <p className="absolute right-0 top-0 rounded-tr-xl bg-zinc-900/80 p-1 text-right text-xs font-medium leading-4 text-white">
            {displayName} {age}
          </p>
        </div>
        <p className="flex h-6 w-fit items-center bg-violet-800 py-0.5 pl-3.75 pr-0.5 font-display text-xl font-extrabold leading-6 text-white">
          {genre}
        </p>
      </div>

      <h3 className="px-1.75 font-display text-xl font-extrabold leading-6 text-white">
        {instrument}
      </h3>

      <div className="flex flex-col pb-1.25">
        <p className="px-1.75 text-sm leading-5 text-white">{city}</p>
        <div className="flex items-center justify-between px-1.75 pt-3">
          <p className="text-xs font-medium leading-4 text-green-500">
            {availability}
          </p>
        </div>
      </div>
    </article>
  )
}