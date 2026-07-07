
import React from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  Link as MuiLink,
  IconButton,
  Divider,
} from "@mui/material";
import { Link } from "react-router-dom";

import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

function FooterBar() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const socialButtonStyle = {
    color: "text.secondary",
    transition: "all .3s ease",
    "&:hover": {
      color: "#7c4dff",
      bgcolor: "rgba(124,77,255,.08)",
      transform: "translateY(-4px)",
    },
  };

  const linkStyle = {
    color: "text.secondary",
    textDecoration: "none",
    transition: "all .25s ease",
    "&:hover": {
      color: "#7c4dff",
      transform: "translateX(6px)",
    },
  };

  return (
    <>
      <Box
        component="footer"
        sx={{
          mt: 10,
          pt: 6,
          pb: 4,
          background:
            "linear-gradient(180deg, rgba(124,77,255,.12) 0%, #0f0f0f 100%)",
          borderTop: "1px solid rgba(124,77,255,.2)",
          boxShadow: "0 -10px 30px rgba(124,77,255,.08)",
        }}
      >
        <Container maxWidth="xl">
          <Stack spacing={5}>
            {/* Top Section */}
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={5}
              justifyContent="space-between"
            >
              {/* About */}
              <Stack spacing={2} flex={1}>
                <Typography
                  variant="h4"
                  fontWeight={900}
                  sx={{
                    background:
                      "linear-gradient(90deg,#7c4dff,#00e5ff)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  🎬 EZMovie
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ maxWidth: 360 }}
                >
                  Discover thousands of blockbuster movies and TV
                  shows from around the world. Browse trending
                  titles, search your favorites, and enjoy a
                  modern cinematic experience anytime.
                </Typography>

                <Typography
                  variant="caption"
                  color="text.secondary"
                >
                  Unlimited Movies • Unlimited Entertainment
                </Typography>
              </Stack>

              {/* Navigation */}
              <Stack spacing={1.5}>
                <Typography fontWeight={700}>
                  Navigation
                </Typography>

                <MuiLink
                  component={Link}
                  to="/"
                  sx={linkStyle}
                >
                  Home
                </MuiLink>

                <MuiLink
                  component={Link}
                  to="/favorites"
                  sx={linkStyle}
                >
                  Favorites
                </MuiLink>
              </Stack>

              {/* Information */}
              <Stack spacing={1.5}>
                <Typography fontWeight={700}>
                  Information
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  🎥 Powered by TMDB API
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  ⚛️ Built with React & Material UI
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  📧 support@ezmovie.com
                </Typography>
              </Stack>

              {/* Social */}
              <Stack spacing={1.5}>
                <Typography fontWeight={700}>
                  Follow Us
                </Typography>

                <Stack direction="row" spacing={1}>
                  <IconButton sx={socialButtonStyle}>
                    <FacebookIcon />
                  </IconButton>

                  <IconButton sx={socialButtonStyle}>
                    <GitHubIcon />
                  </IconButton>

                  <IconButton sx={socialButtonStyle}>
                    <LinkedInIcon />
                  </IconButton>
                </Stack>
              </Stack>
            </Stack>

            <Divider
              sx={{
                borderColor: "rgba(124,77,255,.2)",
              }}
            />

            {/* Bottom */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems="center"
              spacing={2}
            >
              <Typography
                variant="body2"
                color="text.secondary"
              >
                © {currentYear} EZMovie. All rights reserved.
              </Typography>

              <Stack direction="row" spacing={3}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    cursor: "pointer",
                    transition: ".25s",
                    "&:hover": {
                      color: "#7c4dff",
                    },
                  }}
                >
                  Privacy Policy
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    cursor: "pointer",
                    transition: ".25s",
                    "&:hover": {
                      color: "#7c4dff",
                    },
                  }}
                >
                  Terms of Service
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* Back To Top Button */}
      <IconButton
        onClick={scrollToTop}
        sx={{
          position: "fixed",
          right: 24,
          bottom: 24,
          width: 52,
          height: 52,
          bgcolor: "#7c4dff",
          color: "#fff",
          boxShadow: "0 8px 25px rgba(124,77,255,.45)",
          transition: ".3s",
          "&:hover": {
            bgcolor: "#6a3de8",
            transform: "translateY(-4px)",
          },
        }}
      >
        <KeyboardArrowUpIcon />
      </IconButton>
    </>
  );
}

export default FooterBar;
