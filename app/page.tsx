import MovieCard from "../components/MovieCard";

const sampleMovies = [
  {
    id: 1,
    title: "Interstellar",
    releaseYear: 2014,
    actors: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
  },
  {
    id: 2,
    title: "Spider-Man: Into the Spider-Verse",
    releaseYear: 2018,
    actors: ["Shameik Moore", "Hailee Steinfeld", "Jake Johnson"],
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="mb-6 text-3xl font-bold">Movies</h1>

      {/* Display one card per movie in the catalog. */}
      <div className="grid gap-4 sm:grid-cols-2">
        {sampleMovies.map(({ id, title, releaseYear, actors }) => (
          <MovieCard
            key={id}
            title={title}
            releaseYear={releaseYear}
            actors={actors}
          />
        ))}
      </div>
    </main>
  );
}
