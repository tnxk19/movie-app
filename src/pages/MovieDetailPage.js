import React from "react";
import { useEffect, useState } from "react";

import { useParams, Link } from "react-router-dom";

import {
  Box,
  Grid,
  Typography,
  Chip,
  CircularProgress,
  Button,
  IconButton,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

import { getMovieDetail } from "../api";

import { useFavorite } from "../context/FavoriteContext";

import MovieGrid from "../components/MovieGrid";

const IMAGE_URL = process.env.REACT_APP_IMAGE_URL;

function MovieDetailPage() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);

  const [loading, setLoading] = useState(true);

  const { toggleFavorite, isFavorite } = useFavorite();

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);

        const response = await getMovieDetail(id);

        console.log(response.data);

        setMovie(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  if (!movie) {
    return <Typography>Movie not found</Typography>;
  }

  const favorite = isFavorite(movie.id);

  return (
    <Box>
      {/* BACK */}

      <Button component={Link} to="/" sx={{ mb: 3 }}>
        ← Back
      </Button>

      {/* HEADER */}

      <Box
        sx={{
          display: "flex",
          flexDirection: {
            xs: "column",
            md: "row",
          },
          gap: 5,
          alignItems: "flex-start",
        }}
      >
        {/* POSTER */}

        <Box
          sx={{
            width: {
              xs: "100%",
              sm: 300,
            },
            maxWidth: 350,
            flexShrink: 0,
            mx: {
              xs: "auto",
              md: 0,
            },
          }}
        >
          <Box
            component="img"
            src={`${IMAGE_URL}${movie.poster_path}`}
            alt={movie.title}
            sx={{
              width: "100%",
              borderRadius: 3,
              boxShadow: 3,
            }}
          />
        </Box>

        {/* INFO */}

        <Box flex={1}>
          {/* TITLE + FAVORITE */}

          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mb={2}
          >
            <Typography variant="h3" fontWeight={700}>
              {movie.title}
            </Typography>
          </Box>

          {/* YEAR + RATING */}

          <Box display="flex" gap={4} mb={3}>
            <Typography variant="h6" color="text.secondary">
              <IconButton
                onClick={() => toggleFavorite(movie)}
                sx={{ mr: 1, ml: 0 }}
              >
                {favorite ? (
                  <FavoriteIcon color="error" />
                ) : (
                  <FavoriteBorderIcon />
                )}
              </IconButton>
              Add to Favorites
            </Typography>
            <Typography color="text.secondary">
              📅 {movie.release_date?.split("-")[0]}
            </Typography>

            <Typography color="text.secondary">
              <StarIcon
                sx={{ fontSize: 20, verticalAlign: "middle", color: "#FFC107" }}
              />
              {movie.vote_average?.toFixed(1)}
            </Typography>
          </Box>

          {/* GENRES */}

          <Box display="flex" flexWrap="wrap" gap={1} mb={4}>
            {movie.genres.map((genre) => (
              <Chip
                key={genre.id}
                label={genre.name}
                color="primary"
                variant="outlined"
              />
            ))}
          </Box>

          {/* OVERVIEW */}

          <Typography variant="h5" gutterBottom>
            Overview
          </Typography>

          <Typography color="text.secondary" lineHeight={1.8}>
            {movie.overview}
          </Typography>

          {/* CAST */}

          <Typography variant="h5" mb={4} gutterBottom>
            Cast
          </Typography>

          <Grid container spacing={2}>
            {movie.credits.cast.slice(0, 8).map((actor) => (
              <Grid item xs={6} sm={4} md={3} lg={2} key={actor.id}>
                <Typography fontWeight="bold" >
                  {actor.name}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  {actor.character}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>

      {/* RECOMMENDATIONS */}

      <Box mt={10}>
        <Typography variant="h4" mb={3} mt={5}>
          Related Movies
        </Typography>

        <MovieGrid movies={movie.recommendations.results.slice(0, 8)} />
      </Box>
    </Box>
  );
}

export default MovieDetailPage;
