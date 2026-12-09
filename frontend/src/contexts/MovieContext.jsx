import { createContext, useState, useContext, useEffect } from "react";

const MovieContext = createContext()

export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({children}) => {
    const [Favorites, setFavorites] = useState([])

    useEffect(() => {
        const storedFavs = localStorage.getItem("Favorites")

        if(storedFavs) setFavorites(JSON.parse(storedFavs))
    },[])

    useEffect(() => {
        localStorage.setItem('Favorites', JSON.stringify(Favorites))
    },[Favorites])

    const addToFavorites = (movies) => {
        setFavorites(prev => [...prev, movies])
    }

    const removeFromFavorites = (movieId) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId))
    }

    const isFavorites =(movieId) => {
        return Favorites.some(movie => movie.id === movieId)
    }

    const value = {
        Favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorites
    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}