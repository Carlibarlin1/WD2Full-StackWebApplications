/*
 * Julian Knight-Alvarez | December 3, 2026
 * This component displays one movie from the catalog.
 * It receives a title, release year, and array of actor names.
 * It formats the actor names as a comma-separated list.
 * It renders the movie information inside a card.
 */
type MovieCardProps = {
  title: string;
  releaseYear: number;
  actors: string[];
};

export default function MovieCard({
  title,
  releaseYear,
  actors,
}: MovieCardProps) {
  return (
    <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <p className="mt-2 text-sm text-zinc-300">Release year: {releaseYear}</p>
      <p className="mt-1 text-sm text-zinc-300">Actors: {actors.join(", ")}</p>
    </article>
  );
}
