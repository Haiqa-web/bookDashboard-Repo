import React, { createContext, useContext, useState } from "react";

const BookContext = createContext();


export function BookProvider({ children }) {
  const [searchText, setSearchText] = useState("");
  const [genreFilter, setGenreFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [editingBook, setEditingBook] = useState(null);


  const updateSearchText = (text) => {
    setSearchText(text);
    setCurrentPage(1);
  };

  const updateGenreFilter = (genre) => {
    setGenreFilter(genre);
    setCurrentPage(1);
  };

  const updateStatusFilter = (status) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };
  
  const resetFilters = () => {
    setSearchText("");
    setGenreFilter("");
    setStatusFilter("");
    setCurrentPage(1);
  };

 
  const value = {
    filters: { searchText, genreFilter, statusFilter },
    pagination: { currentPage },
    editingBook,
    actions: {
      setSearchText: updateSearchText,
      setGenreFilter: updateGenreFilter,
      setStatusFilter: updateStatusFilter,
      setCurrentPage,
      setEditingBook,
      resetFilters,
    },
  };

  return (
    <BookContext.Provider value={value}>{children}</BookContext.Provider>
  );
}


export const useBookContext = () => useContext(BookContext);