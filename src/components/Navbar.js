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

    // Xóa toàn bộ query params
    window.history.replaceState({}, "", "/");

    // Reload Home để state trở về mặc định
    if (location.pathname === "/") {
      window.location.reload();
    }
  };

  return (
    <AppBar position="sticky">
      <Toolbar>
        {/* LOGO */}

        <Typography
          variant="h5"
          onClick={handleGoHome}
          sx={{
            color: "white",
            textDecoration: "none",
            flexGrow: 1,
            fontWeight: 700,
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          🎬 MovieHub
        </Typography>

        {/* MENU */}

        <Box display="flex" gap={1}>
          <Button color="inherit" onClick={handleGoHome}>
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
          >
            Favorites
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
