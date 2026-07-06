import React from "react";
import {
  Drawer,
  Box,
  IconButton,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

import FilterSidebar from "./FilterSidebar";

function MobileFilterDrawer({
  open,
  onClose,
  genres,
  selectedGenre,
  setSelectedGenre,
}) {
  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
    >
      <Box
        sx={{
          width: 280,
          p: 2,
        }}
      >
        <Box textAlign="right">
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        <FilterSidebar
          genres={genres}
          selectedGenre={selectedGenre}
          setSelectedGenre={setSelectedGenre}
        />
      </Box>
    </Drawer>
  );
}

export default MobileFilterDrawer;