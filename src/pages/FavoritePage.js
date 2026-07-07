import React from "react";
import { Box, Typography, Button } from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

import { Link } from "react-router-dom";

import MovieGrid from "../components/MovieGrid";

import { useFavorite } from "../context/FavoriteContext";

function FavoritePage() {
  const { favorites } = useFavorite();

  // EMPTY STATE

  if (favorites.length === 0) {
    return (
      <Box
        textAlign="center"
        py={10}
        sx={{
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: 4,
          background: "rgba(255,255,255,0.03)",
        }}
      >
        <FavoriteBorderIcon
          sx={{
            fontSize: 80,
            color: "primary.light",
          }}
        />

        <Typography variant="h4" mt={2} fontWeight={700}>
          No favorite movies
        </Typography>

        <Typography color="text.secondary" mt={1}>
          Add some movies to your favorites.
        </Typography>

        <Button component={Link} to="/" variant="contained" sx={{ mt: 4 }}>
          Browse Movies
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 3 }}>
      <Box
        sx={{
          mb: 4,
          p: { xs: 3, md: 4 },
          borderRadius: 4,
          background: "linear-gradient(90deg, rgba(255, 82, 82, 0.16), rgba(124, 77, 255, 0.16))",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <Typography variant="h4" fontWeight={800}>
          ❤️ Favorite Movies
        </Typography>
        <Typography color="text.secondary" mt={1}>
          Your curated watchlist, ready whenever you are.
        </Typography>
      </Box>

      <Box sx={{ mt: 2 }}>
        <MovieGrid movies={favorites} />
      </Box>
    </Box>
  );
}

export default FavoritePage;
