import React from "react";
import Grid from "@mui/material/Grid";
import MovieCard from "./MovieCard";

function MovieGrid({ movies }) {
  return (
    <Grid container spacing={3}>
      {movies.map((movie) => (
        <Grid
          key={movie.id}
          size={{
            xs: 6,
            sm: 4,
            md: 4,
            lg: 3,
          }}
          sx={{
            display: "flex",
          }}
        >
          <MovieCard movie={movie} />
        </Grid>
      ))}
    </Grid>
  );
}

export default MovieGrid;