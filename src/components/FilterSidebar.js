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
        bgcolor: "#fff",
        borderRadius: 3,
        boxShadow: 1,
        position: "sticky",
        top: 90,
      }}
    >
      <Typography
        variant="h6"
        mb={2}
        fontWeight={700}
      >
        Genres
      </Typography>

      <List disablePadding>
        <ListItemButton
          selected={selectedGenre === ""}
          onClick={() =>
            setSelectedGenre("")
          }
          sx={{
            borderRadius: 2,
            mb: 1,
          }}
        >
          <ListItemText primary="All" />
        </ListItemButton>

        {genres.map((genre) => (
          <ListItemButton
            key={genre.id}
            selected={
              String(genre.id) === selectedGenre
            }
            onClick={() =>
              setSelectedGenre(
                String(genre.id)
              )
            }
            sx={{
              borderRadius: 2,
              mb: 1,
            }}
          >
            <ListItemText
              primary={genre.name}
            />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}

export default FilterSidebar;