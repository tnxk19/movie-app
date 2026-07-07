// src/pages/HomePage.jsx

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { Box, Grid, Button, useMediaQuery, Typography } from "@mui/material";

import FilterListIcon from "@mui/icons-material/FilterList";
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
          mb: 4,
          p: { xs: 3, md: 4 },
          borderRadius: 1,
          background: "linear-gradient(90deg, rgba(124,77,255,0.18), rgba(0,229,255,0.12))",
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
