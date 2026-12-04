
import MovieCard from "../components/MovieCard";
import { supabase } from "../lib/supabase";

export const dynamic = "force-dynamic";

export default async function Home() {
  // Fetch the newest movie records first.
  const { data: movies, error } = await supabase
    .from("movies")
    .select("id, title, release_year, actors")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Could not load movies:", error.message);
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="mb-6 text-3xl font-bold">Movies</h1>

      {error ? (
        <p role="alert">Could not load movies. Please try again later.</p>
      ) : movies?.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              title={movie.title}
              releaseYear={movie.release_year}
              actors={movie.actors.split(",").map((actor: string) => actor.trim())}
            />
          ))}
        </div>
      ) : (
        <p>No movies have been added yet.</p>
      )}
    </main>
  );
}
