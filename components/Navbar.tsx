/*
 * Julian Knight-Alvarez | December 3, 2026
 * This component provides the site's main navigation.
 * It takes no props.
 * It uses fixed paths for the movie list and login pages.
 * It renders the company name and two navigation links.
 */
import Link from "next/link";

export default function Navbar() {  
  return (
    <header className="border-b border-zinc-800 bg-zinc-950 text-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4"
      >
        <Link href="/" className="text-lg font-semibold">
          IMR Movies
        </Link>

        <div className="flex gap-5 text-sm">
          <Link href="/" className="hover:underline">Movies</Link>
          <Link href="/login" className="hover:underline">Log in</Link>
        </div>
      </nav>
    </header>
  );
}
