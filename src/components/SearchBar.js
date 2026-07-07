import React from "react";
import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <TextField
      fullWidth
      label="Search movies..."
      variant="outlined"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon color="primary" />
          </InputAdornment>
        ),
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: 4,
          backgroundColor: "rgba(255,255,255,0.04)",
          backdropFilter: "blur(8px)",
          "& fieldset": {
            borderColor: "rgba(255,255,255,0.14)",
          },
          "&:hover fieldset": {
            borderColor: "#7c4dff",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#7c4dff",
            borderWidth: 2,
          },
        },
      }}
    />
  );
}

export default SearchBar;