import React from "react";
import { TextField } from "@mui/material";

function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <TextField
      fullWidth
      label="Search movies..."
      variant="outlined"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  );
}

export default SearchBar;