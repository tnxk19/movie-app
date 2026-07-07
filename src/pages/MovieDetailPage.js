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
  Card,
  Stack,
  Divider,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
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
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (!movie) {
    return (
      <Box textAlign="center" py={5}>
        <Typography variant="h5">Film không tìm thấy</Typography>
      </Box>
    );
  }

  const favorite = isFavorite(movie.id);

  return (
    <Box sx={{ pt: 3, pb: 6, maxWidth: 1400, mx: "auto", px: { xs: 2, sm: 3 } }}>
      {/* BACK BUTTON */}
      <Button
        component={Link}
        to="/"
        startIcon={<ArrowBackIosNewIcon />}
        sx={{
          mb: 4,
          color: "text.secondary",
          transition: "all 0.3s ease",
          fontSize: "0.95rem",
          fontWeight: 600,
          "&:hover": {
            color: "#7c4dff",
            bgcolor: "rgba(124,77,255,0.1)",
            transform: "translateX(-4px)",
          },
        }}
      >
        Back to Home
      </Button>

      {/* MAIN CONTENT - HERO SECTION */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "350px 1fr" },
          gap: { xs: 4, md: 6 },
          alignItems: "flex-start",
          mb: 8,
        }}
      >
        {/* POSTER CARD */}
        <Box
          sx={{
            position: "sticky",
            top: 20,
            width: "100%",
            maxWidth: 350,
          }}
        >
          <Card
            sx={{
              overflow: "hidden",
              borderRadius: 1,
              boxShadow: "0 25px 60px rgba(124,77,255,0.3)",
              border: "1px solid rgba(124,77,255,0.3)",
              transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
              background: "rgba(255,255,255,0.02)",
              backdropFilter: "blur(10px)",
              "&:hover": {
                transform: "translateY(-12px)",
                boxShadow: "0 40px 80px rgba(124,77,255,0.4)",
                border: "1px solid rgba(0,229,255,0.5)",
              },
            }}
          >
            <Box
              component="img"
              src={`${IMAGE_URL}${movie.poster_path}`}
              alt={movie.title}
              sx={{
                width: "100%",
                height: "auto",
                display: "block",
                aspectRatio: "2/3",
                objectFit: "cover",
              }}
            />
          </Card>
        </Box>

        {/* MOVIE INFO */}
        <Box>
          {/* TITLE SECTION */}
          <Box mb={4}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 900,
                fontSize: { xs: "2rem", md: "3rem" },
                background: "linear-gradient(135deg, #ffffff, #00e5ff)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                mb: 2,
                letterSpacing: "-0.5px",
              }}
            >
              {movie.title}
            </Typography>

            {/* YEAR + RATING + POPULARITY */}
            <Stack direction="row" spacing={2} sx={{ mb: 3, flexWrap: "wrap" }}>
              <Chip
                icon={<StarIcon />}
                label={`${movie.vote_average?.toFixed(1)}/10`}
                sx={{
                  bgcolor: "rgba(255,193,7,0.2)",
                  color: "#ffd54f",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  py: 3,
                  px: 1,
                  border: "1px solid rgba(255,193,7,0.3)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    bgcolor: "rgba(255,193,7,0.3)",
                    transform: "scale(1.05)",
                  },
                }}
              />
              <Chip
                label={`📅 ${movie.release_date?.split("-")[0]}`}
                sx={{
                  bgcolor: "rgba(0,229,255,0.15)",
                  color: "#00e5ff",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  py: 3,
                  px: 1,
                  border: "1px solid rgba(0,229,255,0.3)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    bgcolor: "rgba(0,229,255,0.25)",
                    transform: "scale(1.05)",
                  },
                }}
              />
              {movie.popularity && (
                <Chip
                  label={`🔥 ${Math.round(movie.popularity)} trending`}
                  sx={{
                    bgcolor: "rgba(244,67,54,0.15)",
                    color: "#ff5252",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    py: 3,
                    px: 1,
                    border: "1px solid rgba(244,67,54,0.3)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      bgcolor: "rgba(244,67,54,0.25)",
                      transform: "scale(1.05)",
                    },
                  }}
                />
              )}
            </Stack>
          </Box>

          {/* FAVORITE BUTTON */}
          <Button
            onClick={() => toggleFavorite(movie)}
            variant="contained"
            size="large"
            startIcon={favorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            sx={{
              width: "100%",
              py: 2,
              mb: 4,
              borderRadius: 1,
              fontSize: "1rem",
              fontWeight: 700,
              textTransform: "none",
              background: favorite
                ? "linear-gradient(135deg, #ff6b6b, #ff0080)"
                : "linear-gradient(135deg, #7c4dff, #00e5ff)",
              boxShadow: favorite
                ? "0 8px 24px rgba(255, 0, 128, 0.4)"
                : "0 8px 24px rgba(124, 77, 255, 0.4)",
              border: "1px solid rgba(255,255,255,0.2)",
              transition: "all 0.3s ease",
              overflow: "hidden",
              position: "relative",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: favorite
                  ? "0 12px 32px rgba(255, 0, 128, 0.5)"
                  : "0 12px 32px rgba(124, 77, 255, 0.5)",
              },
              "&:active": {
                transform: "translateY(0)",
              },
            }}
          >
            {favorite ? "Added to Favorites" : "Add to Favorites"}
          </Button>

          {/* GENRES */}
          <Box mb={4}>
            <Typography
              variant="subtitle2"
              sx={{
                color: "text.secondary",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1px",
                mb: 1.5,
                fontSize: "0.75rem",
              }}
            >
              Genres
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 1,
              }}
            >
              {movie.genres.map((genre, index) => (
                <Chip
                  key={genre.id}
                  label={genre.name}
                  sx={{
                    bgcolor: `rgba(124,77,255,${0.15 + index * 0.05})`,
                    color: "#7c4dff",
                    fontWeight: 600,
                    border: "1.5px solid rgba(124,77,255,0.4)",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                    "&:hover": {
                      bgcolor: "rgba(124,77,255,0.3)",
                      borderColor: "#7c4dff",
                      transform: "translateY(-2px)",
                    },
                  }}
                />
              ))}
            </Box>
          </Box>

          <Divider sx={{ my: 3, opacity: 0.3, borderColor: "rgba(124,77,255,0.2)" }} />

          {/* OVERVIEW */}
          <Box mb={4}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                mb: 2,
                color: "white",
                fontSize: "0.95rem",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Overview
            </Typography>
            <Typography
              sx={{
                color: "text.secondary",
                lineHeight: 1.8,
                fontSize: "0.95rem",
                textAlign: "justify",
              }}
            >
              {movie.overview}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* CAST SECTION */}
      {movie.credits?.cast && movie.credits.cast.length > 0 && (
        <Box mb={8}>
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                mb: 1,
                fontSize: { xs: "1.5rem", md: "2rem" },
                background: "linear-gradient(135deg, #ffffff, #00e5ff)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Cast
            </Typography>
            <Box
              sx={{
                width: 60,
                height: 4,
                background: "linear-gradient(90deg, #7c4dff, #00e5ff)",
                borderRadius: 1,
              }}
            />
          </Box>

          <Grid container spacing={2.5}>
            {movie.credits.cast.slice(0, 12).map((actor, index) => (
              <Grid item xs={6} sm={4} md={3} lg={2} key={actor.id}>
                <Card
                  sx={{
                    h: "100%",
                    background: "linear-gradient(135deg, rgba(124,77,255,0.1), rgba(0,229,255,0.05))",
                    border: "1.5px solid rgba(124,77,255,0.2)",
                    borderRadius: 1,
                    transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    p: 2,
                    cursor: "pointer",
                    position: "relative",
                    overflow: "hidden",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: "-100%",
                      width: "100%",
                      height: "100%",
                      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
                      transition: "left 0.5s ease",
                    },
                    "&:hover": {
                      background: "linear-gradient(135deg, rgba(124,77,255,0.2), rgba(0,229,255,0.1))",
                      border: "1.5px solid rgba(0,229,255,0.5)",
                      boxShadow: "0 12px 28px rgba(124,77,255,0.25)",
                      transform: "translateY(-6px)",
                      "&::before": {
                        left: "100%",
                      },
                    },
                  }}
                >
                  <Typography
                    fontWeight={700}
                    variant="body2"
                    sx={{
                      color: "white",
                      mb: 0.8,
                      fontSize: "0.9rem",
                      noWrap: true,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {actor.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "text.secondary",
                      display: "block",
                      fontSize: "0.75rem",
                      noWrap: true,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    as {actor.character}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      <Divider sx={{ my: 6, opacity: 0.2, borderColor: "rgba(124,77,255,0.2)" }} />

      {/* RECOMMENDATIONS SECTION */}
      {movie.recommendations?.results && movie.recommendations.results.length > 0 && (
        <Box>
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                mb: 1,
                fontSize: { xs: "1.5rem", md: "2rem" },
                background: "linear-gradient(135deg, #ffffff, #00e5ff)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Recommendations
            </Typography>
            <Box
              sx={{
                width: 60,
                height: 4,
                background: "linear-gradient(90deg, #7c4dff, #00e5ff)",
                borderRadius: 1,
              }}
            />
          </Box>
          <MovieGrid movies={movie.recommendations.results.slice(0, 8)} />
        </Box>
      )}
    </Box>
  );
}

export default MovieDetailPage;