import movieApi from "./movieApi";

export const getMovies = (params) =>
  movieApi.get("/discover/movie", {
    params,
  });

export const searchMovies = (query, page = 1) =>
  movieApi.get("/search/movie", {
    params: {
      query,
      page,
    },
  });

export const getMovieDetail = (id) =>
  movieApi.get(`/movie/${id}`, {
    params: {
      append_to_response: "credits,recommendations",
    },
  });

export const getGenres = () =>
  movieApi.get("/genre/movie/list");