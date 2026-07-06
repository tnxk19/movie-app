import React from "react";
import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import HomePage from "../pages/HomePage";
import MovieDetailPage from "../pages/MovieDetailPage";
import FavoritePage from "../pages/FavoritePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,

    children: [
      {
        index: true,
        element: <HomePage />,
      },

      {
        path: "movies/:id",
        element: <MovieDetailPage />,
      },

      {
        path: "favorites",
        element: <FavoritePage />,
      },
    ],
  },
]);

export default router;