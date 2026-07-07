import React from "react";

import { Box, Container } from "@mui/material";

import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";

function MainLayout() {
  return (
    <Box sx={{ minHeight: "100vh", pb: 6 }}>
      <Navbar />

      <Container
        maxWidth="xl"
        sx={{
          mt: 4,
          mb: 4,
        }}
      >
        <Outlet />
      </Container>
    </Box>
  );
}

export default MainLayout;