import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

import { Link } from "react-router-dom";
import { useFavorite } from "../context/FavoriteContext";

const IMAGE_URL = process.env.REACT_APP_IMAGE_URL;

function MovieCard({ movie }) {
  const { toggleFavorite, isFavorite } = useFavorite();
  const favorite = isFavorite(movie.id);

  const handleFavoriteClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(movie);
  };

  return (
    <Card
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        borderRadius: 3,
        position: "relative",
        overflow: "visible",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 8,
          right: 8,
          zIndex: 2,
        }}
      >
        <Button
          variant="contained"
          color={favorite ? "error" : "primary"}
          onClick={handleFavoriteClick}
          sx={{
            minWidth: 36,
            width: 36,
            height: 36,
            p: 0,
            borderRadius: "50%",
            boxShadow: 3,
          }}
          aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
        >
          {favorite ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
        </Button>
      </Box>

      {/* Poster */}
      <CardMedia
        component="img"
        image={`${IMAGE_URL}${movie.poster_path}`}
        alt={movie.title}
        sx={{
          aspectRatio: "2 / 3",
          objectFit: "cover",
        }}
      />

      {/* Content */}
      <CardContent
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography variant="h6" noWrap>
          {movie.title}
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 1,
            mb: 2,
          }}
        >
          {/* Year */}
          <Typography variant="body2" color="text.secondary">
            {movie.release_date?.split("-")[0]}
          </Typography>

          {/* Rating */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            <StarIcon
              sx={{
                fontSize: 18,
                color: "#FFC107",
              }}
            />

            <Typography variant="body2" fontWeight={600}>
              {movie.vote_average?.toFixed(1)}
            </Typography>
          </Box>
        </Box>

        {/* Đẩy button xuống cuối */}
        <Box mt="auto">
          <Button
            fullWidth
            variant="contained"
            component={Link}
            to={`/movies/${movie.id}`}
          >
            View Details
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default MovieCard;
