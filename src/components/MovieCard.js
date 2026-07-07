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
        borderRadius: 1,
        position: "relative",
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 18px 45px rgba(0,0,0,0.24)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 24px 60px rgba(0,0,0,0.32)",
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 10,
          right: 10,
          zIndex: 2,
        }}
      >
        <Button
          variant="contained"
          color={favorite ? "error" : "primary"}
          onClick={handleFavoriteClick}
          sx={{
            minWidth: 40,
            width: 40,
            height: 40,
            p: 0,
            borderRadius: "50%",
            boxShadow: 4,
          }}
          aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
        >
          {favorite ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
        </Button>
      </Box>

      <CardMedia
        component="img"
        image={`${IMAGE_URL}${movie.poster_path}`}
        alt={movie.title}
        sx={{
          aspectRatio: "2 / 3",
          objectFit: "cover",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      />

      <CardContent
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          bgcolor: "rgba(255,255,255,0.03)",
        }}
      >
        <Typography variant="h6" noWrap sx={{ fontWeight: 700 }}>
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
          <Typography variant="body2" color="text.secondary">
            {movie.release_date?.split("-")[0]}
          </Typography>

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

        <Box mt="auto">
          <Button
            fullWidth
            variant="contained"
            component={Link}
            to={`/movies/${movie.id}`}
            sx={{
              background: "linear-gradient(90deg, #7c4dff, #00e5ff)",
              boxShadow: "0 10px 24px rgba(0, 229, 255, 0.2)",
            }}
          >
            View Details
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default MovieCard;
