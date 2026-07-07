import React from "react";
import { AppBar, Toolbar, Typography, Box, Button, Badge } from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";

import { useNavigate, useLocation, Link } from "react-router-dom";

import { useFavorite } from "../context/FavoriteContext";

function Navbar() {
  const { favorites } = useFavorite();

  const navigate = useNavigate();
  const location = useLocation();

  const handleGoHome = () => {
    navigate("/", {
      replace: location.pathname === "/",
    });

    window.history.replaceState({}, "", "/");

    if (location.pathname === "/") {
      window.location.reload();
    }
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "rgba(8, 12, 31, 0.86)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      <Toolbar sx={{ minHeight: { xs: 72, sm: 80 } }}>
        <Box
          onClick={handleGoHome}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexGrow: 1,
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          <Box
            sx={{
              display: "grid",
              placeItems: "center",
              width: 42,
              height: 42,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #7c4dff, #00e5ff)",
              fontSize: 22,
            }}
          >
            🎬
          </Box>

          <Typography
            variant="h5"
            sx={{
              fontWeight: 800,
              background: "linear-gradient(90deg, #ffffff, #b8c4ff)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            MovieHub
          </Typography>
        </Box>

        <Box display="flex" gap={1}>
          <Button
            color="inherit"
            onClick={handleGoHome}
            sx={{
              borderRadius: 999,
              px: 2,
              "&:hover": { backgroundColor: "rgba(255,255,255,0.12)" },
            }}
          >
            Home
          </Button>

          <Button
            component={Link}
            to="/favorites"
            color="inherit"
            startIcon={
              <Badge badgeContent={favorites.length} color="error">
                <FavoriteIcon />
              </Badge>
            }
            sx={{
              borderRadius: 999,
              px: 2,
              "&:hover": { backgroundColor: "rgba(255,255,255,0.12)" },
            }}
          >
            Favorites
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
