// src/pages/HomePage.jsx

import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
  Box,
  Grid,
  Button,
  Chip,
  IconButton,
  Stack,
  useMediaQuery,
  Typography,
} from "@mui/material";

import FilterListIcon from "@mui/icons-material/FilterList";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { useTheme } from "@mui/material/styles";

import SearchBar from "../components/SearchBar";
import FilterSidebar from "../components/FilterSidebar";
import MobileFilterDrawer from "../components/MobileFilterDrawer";
import MovieGrid from "../components/MovieGrid";
import PaginationBar from "../components/PaginationBar";

import LoadingScreen from "../components/common/LoadingScreen";
import ErrorMessage from "../components/common/ErrorMessage";

import useDebounce from "../hooks/useDebounce";
import useMovies from "../hooks/useMovies";

import { getGenres } from "../api";

function HomePage() {
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [searchParams, setSearchParams] = useSearchParams();

  // ==========================
  // STATE
  // ==========================

  const [genres, setGenres] = useState([]);

  const [mobileOpen, setMobileOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || "",
  );

  const [selectedGenre, setSelectedGenre] = useState(
    searchParams.get("genre") || "",
  );

  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const [activeSlide, setActiveSlide] = useState(0);

  // ==========================
  // DEBOUNCE
  // ==========================

  const debouncedSearch = useDebounce(searchQuery, 500);

  // ==========================
  // CUSTOM HOOK
  // ==========================

  const { movies, loading, error, totalPages } = useMovies({
    page,
    search: debouncedSearch,
    genre: selectedGenre,
  });

  const featuredMovies = [...movies]
    .filter((movie) => typeof movie.vote_average === "number")
    .sort((a, b) => b.vote_average - a.vote_average)
    .slice(0, 10);

  const activeMovie = featuredMovies[activeSlide] || null;

  // ==========================
  // FETCH GENRES
  // ==========================

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await getGenres();

        setGenres(response.data.genres);
      } catch (error) {
        console.log(error);
      }
    };

    fetchGenres();
  }, []);

  // ==========================
  // RESET PAGE
  // ==========================

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, selectedGenre]);

  useEffect(() => {
    setActiveSlide(0);
  }, [debouncedSearch, selectedGenre]);

  useEffect(() => {
    if (featuredMovies.length <= 1) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % featuredMovies.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [featuredMovies.length]);

  // ==========================
  // UPDATE URL PARAMS
  // ==========================

  useEffect(() => {
    const params = {};

    if (page > 1) {
      params.page = page;
    }

    if (selectedGenre) {
      params.genre = selectedGenre;
    }

    if (searchQuery) {
      params.search = searchQuery;
    }

    setSearchParams(params);
  }, [page, selectedGenre, searchQuery, setSearchParams]);

  return (
    <Box sx={{ mt: 3 }}>
      <Box
        sx={{
          position: "relative",
          p: { xs: 3, md: 4 },
          minHeight: { xs: 360, md: 430 },
          borderRadius: 1,
          overflow: "hidden",
          background:
            "linear-gradient(120deg, rgba(124,77,255,0.2), rgba(0,229,255,0.14))",
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
          mb: 3,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: activeMovie?.backdrop_path
              ? `linear-gradient(90deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0.12) 100%), url(https://image.tmdb.org/t/p/original${activeMovie.backdrop_path}) center/cover`
              : "linear-gradient(90deg, rgba(0,0,0,0.82), rgba(0,0,0,0.35))",
            zIndex: 0,
          }}
        />

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={2}
            sx={{ mb: 2 }}
          >
            <Box>
              <Typography variant="h2" fontWeight={800} color="white" mt={0.5}>
                {activeMovie?.title || "Featured movie"}
              </Typography>
            </Box>
          </Stack>

          <Typography
            sx={{
              maxWidth: 500,
              color: "rgba(255,255,255,0.84)",
              lineHeight: 1.7,
              mb: 2,
            }}
          >
            {activeMovie?.overview}
          </Typography>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            alignItems={{ xs: "flex-start", sm: "center" }}
          >
            <Chip
              label={`⭐ ${activeMovie?.vote_average?.toFixed(1) || "0.0"} / 10`}
              sx={{
                bgcolor: "rgba(255,193,7,0.18)",
                color: "#ffd54f",
                fontWeight: 700,
              }}
            />
            <Chip
              label={activeMovie?.release_date?.split("-")[0] || "N/A"}
              sx={{ bgcolor: "rgba(255,255,255,0.14)", color: "white" }}
            />
            <Button
              component={Link}
              to={`/movies/${activeMovie?.id}`}
              variant="contained"
              sx={{
                borderRadius: 999,
                bgcolor: "white",
                color: "#111827",
                fontWeight: 700,
                px: 3,
                "&:hover": { bgcolor: "#f3f4f6" },
              }}
            >
              View Details
            </Button>
          </Stack>
        </Box>
        <Box
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 20,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2,
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="center"
            spacing={1.5}
            sx={{
              width: "fit-content",
            }}
          >
            {/* Nút Previous */}
            <IconButton
              size="small"
              onClick={() =>
                setActiveSlide((prev) =>
                  prev === 0 ? featuredMovies.length - 1 : prev - 1,
                )
              }
              sx={{
                width: 32,
                height: 32,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "rgba(255,255,255,0.14)",
                color: "white",
                backdropFilter: "blur(10px)",
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.2)",
                },
              }}
            >
              <ArrowBackIosNewIcon fontSize="small" />
            </IconButton>

            {/* Container 10 chấm */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 1,
                flexShrink: 0,
              }}
            >
              {featuredMovies.slice(0, 10).map((_, index) => (
                <Box
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    cursor: "pointer",
                    bgcolor:
                      index === activeSlide
                        ? "white"
                        : "rgba(255,255,255,0.45)",
                    boxShadow:
                      index === activeSlide
                        ? "0 0 8px rgba(255,255,255,0.8)"
                        : "none",
                    transition: "all 0.2s ease",
                    flexShrink: 0,
                  }}
                />
              ))}
            </Box>

            {/* Nút Next */}
            <IconButton
              size="small"
              onClick={() =>
                setActiveSlide((prev) => (prev + 1) % featuredMovies.length)
              }
              sx={{
                width: 32,
                height: 32,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "rgba(255,255,255,0.14)",
                color: "white",
                backdropFilter: "blur(10px)",
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.2)",
                },
              }}
            >
              <ArrowForwardIosIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Box>
      </Box>
      <Box
        sx={{
          mb: 4,
          p: { xs: 3, md: 4 },
          borderRadius: 1,
          background:
            "linear-gradient(90deg, rgba(124,77,255,0.18), rgba(0,229,255,0.12))",
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
        }}
      >
        <Typography variant="h4" fontWeight={800} mb={1}>
          Find your next favorite movie
        </Typography>
        <Typography color="text.secondary">
          Explore trending films, filter by genre, and save the ones you love.
        </Typography>
      </Box>

      {/* MOBILE FILTER BUTTON */}

      {isMobile && (
        <>
          <Box mb={2}>
            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              onClick={() => setMobileOpen(true)}
            >
              Genres
            </Button>
          </Box>

          <MobileFilterDrawer
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            genres={genres}
            selectedGenre={selectedGenre}
            setSelectedGenre={setSelectedGenre}
          />
        </>
      )}

      <Grid container spacing={3}>
        {!isMobile && (
          <Grid size={{ xs: 12, md: 3 }}>
            <FilterSidebar
              genres={genres}
              selectedGenre={selectedGenre}
              setSelectedGenre={setSelectedGenre}
            />
          </Grid>
        )}

        <Grid size={{ xs: 12, md: 9 }}>
          {featuredMovies.length > 0 && (
            <Box sx={{ mb: 4 }}>
              <Box
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: 3,
                  border: "1px solid rgba(255,255,255,0.12)",
                  boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
                  background:
                    "linear-gradient(120deg, rgba(124,77,255,0.22), rgba(0,229,255,0.16))",
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background: activeMovie?.backdrop_path
                      ? `linear-gradient(90deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0.12) 100%), url(https://image.tmdb.org/t/p/original${activeMovie.backdrop_path}) center/cover`
                      : "linear-gradient(90deg, rgba(0,0,0,0.82), rgba(0,0,0,0.35))",
                  }}
                />
              </Box>
            </Box>
          )}

          {/* Search */}
          <Box sx={{ mb: 5 }}>
            <SearchBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </Box>

          {loading && <LoadingScreen />}

          {error && <ErrorMessage message={error} />}

          {!loading && !error && (
            <>
              {/* Movie Grid */}
              <Box sx={{ mt: 2, mb: 6 }}>
                <MovieGrid movies={movies} />
              </Box>

              {/* Pagination */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  mt: 2,
                  mb: 4,
                }}
              >
                <PaginationBar
                  page={page}
                  totalPages={totalPages}
                  setPage={setPage}
                />
              </Box>
            </>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}

export default HomePage;
