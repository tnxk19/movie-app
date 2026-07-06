import React from "react";
import { Box, CircularProgress } from "@mui/material";

function LoadingScreen() {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      py={10}
    >
      <CircularProgress />
    </Box>
  );
}

export default LoadingScreen;