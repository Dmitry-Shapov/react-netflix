import MovieCard from "./MovieCard";
// import { MOVIES } from "./movies.data";
import { useMemo, useEffect, useState } from "react";
import { useDebounce } from "./hooks/useDebounce";
import { useTheme } from "./hooks/useTheme";
// import "./App.css";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://52a74a87301072e5.mokky.dev/movies"
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Something went wrong");
        }

        setData(data);
      } catch (error) {
        console.error("Error fetching:", error.message);
      }
    };

    fetchData();
  }, []);

  const { theme, toggleTheme } = useTheme();

  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 400);
  const movies = useMemo(() => {
    return data.filter((movie) =>
      movie.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [debouncedSearch, data]);

  return (
    <div className="min-h-screen w-full bg-white dark:bg-black text-black dark:text-white px-6 py-5">
      <header className="mb-10 flex items-center justify-between sm:flex-row flex-col">
        <p className="h-8 w-auto">Каталог фильмов</p>
        <div>
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
            }}
            placeholder="Seacrh..."
            className="border border-dark/15 dark:border-white/15 px-2 py-1 rounder outline-0"
          />
          <button
            onClick={toggleTheme}
            className="text-sm px-3 py-1 rounder border border-white/20 dark:border-white/10 hover:bg-white hover:text-black dark:hover:bg-white/10 transition"
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </header>
      {/* <main className="flex gap-8 flex-wrap columns-6"> */}
      <main className="grid 2xl:grid-cols-8 xl:grid-cols-6 sm:grid-cols-3 grid-cols-2 gap-8">
        {movies.length ? (
          movies.map((movie) => (
            <MovieCard
              key={movie.name}
              names={movie.name}
              image={movie.image}
              year={movie.year}
              description={movie.description}
              tags={movie.tags}
              rating={movie.rating}
            />
          ))
        ) : (
          <p>Movies not found</p>
        )}
      </main>
    </div>
  );
}

export default App;
