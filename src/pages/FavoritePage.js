import React from "react";
import {
  Box,
  Typography,
  Button,
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

import { Link } from "react-router-dom";

import MovieGrid from "../components/MovieGrid";

import { useFavorite } from "../context/FavoriteContext";

function FavoritePage() {
  const { favorites } =
    useFavorite();

  // EMPTY STATE

  if (
    favorites.length === 0
  ) {
    return (
      <Box
        textAlign="center"
        py={10}
      >

        <FavoriteBorderIcon
          sx={{
            fontSize: 80,
            color: "gray",
          }}
        />

        <Typography
          variant="h4"
          mt={2}
        >
          No favorite movies
        </Typography>

        <Typography
          color="text.secondary"
          mt={1}
        >
          Add some movies
          to your favorites.
        </Typography>

        <Button
          component={Link}
          to="/"
          variant="contained"
          sx={{ mt: 4 }}
        >
          Browse Movies
        </Button>

      </Box>
    );
  }

  return (
  <Box sx={{ mt: 3 }}>
    <Typography
      variant="h4"
      sx={{
        mb: 5,
        fontWeight: "bold",
      }}
    >
      ❤️ Favorite Movies
    </Typography>

    <Box sx={{ mt: 2 }}>
      <MovieGrid movies={favorites} />
    </Box>
  </Box>
);
}

export default FavoritePage;