import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import FavoritesPage from "./pages/FavoritesPage";
import FavoritesProvider from "./contexts/FavoritesProvider.jsx";
import ThemeProvider from "./contexts/ThemeProvider.jsx";
import "./index.css";
import { AddMoviePage, MovieDetailsPage } from "./pages/lazy-pages.js";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ThemeProvider>
            <FavoritesProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<App />}>
                            <Route index element={<HomePage />} />
                            <Route path="about" element={<AboutPage />}>
                                <Route path="xpto" element={<p>XPTO</p>} />
                            </Route>
                            <Route
                                path="movies/:id"
                                element={<MovieDetailsPage />}
                            />
                            <Route
                                path="movies/new"
                                element={<AddMoviePage />}
                            />
                            <Route
                                path="favorites"
                                element={<FavoritesPage />}
                            />
                            <Route path="*" element={<NotFoundPage />} />
                        </Route>
                    </Routes>
                </BrowserRouter>
            </FavoritesProvider>
        </ThemeProvider>
    </StrictMode>,
);
