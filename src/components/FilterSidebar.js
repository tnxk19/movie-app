import React from "react";
import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";

function FilterSidebar({
  genres,
  selectedGenre,
  setSelectedGenre,
}) {
  return (
    <Box
      sx={{
        p: 3,
        bgcolor: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 1,
        boxShadow: "0 18px 45px rgba(0,0,0,0.24)",
        position: "sticky",
        top: 90,
        backdropFilter: "blur(12px)",
      }}
    >
      <Typography variant="h6" mb={2} fontWeight={700} color="primary.light">
        Genres
      </Typography>

      <List disablePadding>
        <ListItemButton
          selected={selectedGenre === ""}
          onClick={() => setSelectedGenre("")}
          sx={{
            borderRadius: 2,
            mb: 1,
            "&.Mui-selected": {
              backgroundColor: "rgba(124, 77, 255, 0.2)",
            },
          }}
        >
          <ListItemText primary="All" />
        </ListItemButton>

        {genres.map((genre) => (
          <ListItemButton
            key={genre.id}
            selected={String(genre.id) === selectedGenre}
            onClick={() => setSelectedGenre(String(genre.id))}
            sx={{
              borderRadius: 2,
              mb: 1,
              "&.Mui-selected": {
                backgroundColor: "rgba(124, 77, 255, 0.2)",
              },
            }}
          >
            <ListItemText primary={genre.name} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}

export default FilterSidebar;