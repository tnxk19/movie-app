import { useEffect, useState } from "react";

import { getMovies, searchMovies } from "../api";

function useMovies({ page, search, genre }) {
  const [movies, setMovies] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError("");

        let response;

        if (search.trim()) {
          response = await searchMovies(search, page);
        } else {
          response = await getMovies({
            page,
            with_genres: genre || undefined,
          });
        }

        setMovies(response.data.results);

        setTotalPages(Math.min(response.data.total_pages, 500));
      } catch (error) {
        setError("Cannot load movies.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [page, search, genre]);

  return {
    movies,
    loading,
    error,
    totalPages,
  };
}

export default useMovies;
