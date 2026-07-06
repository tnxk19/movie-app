import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import { FavoriteProvider } from "./context/FavoriteContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>

    <FavoriteProvider>
      <App />
    </FavoriteProvider>

  </React.StrictMode>
);