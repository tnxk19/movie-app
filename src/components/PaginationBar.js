import React from "react";
import {
  Box,
  Pagination,
} from "@mui/material";

function PaginationBar({
  page,
  totalPages,
  setPage,
}) {
  const handleChange = (
    event,
    value
  ) => {
    setPage(value);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <Box
      sx={{
        mt: 5, // khoảng cách với MovieGrid
        mb: 3,
        display: "flex",
        justifyContent: "center", // căn giữa
      }}
    >
      <Pagination
        page={page}
        count={Math.min(
          totalPages,
          500
        )}
        onChange={handleChange}
        color="primary"
        size="large"
      />
    </Box>
  );
}

export default PaginationBar;