import React,{ createContext, useContext, useEffect, useState } from "react";

const FavoriteContext = createContext();

export function FavoriteProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(
      localStorage.getItem("favorites")
    ) || [];
  });

  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const toggleFavorite = (movie) => {
    const existed = favorites.find(
      (item) => item.id === movie.id
    );

    if (existed) {
      setFavorites(
        favorites.filter(
          (item) => item.id !== movie.id
        )
      );
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  const isFavorite = (id) => {
    return favorites.some(
      (movie) => movie.id === id
    );
  };

  return (
    <FavoriteContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoriteContext.Provider>
  );
}

export const useFavorite = () =>
  useContext(FavoriteContext);