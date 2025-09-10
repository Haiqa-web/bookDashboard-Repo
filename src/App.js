import React from 'react'
import BookPage from './pages/BookPage'
import { ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Routes, Route, Navigate} from "react-router-dom";
import AddBookForm from './components/AddBookForm';

function App  () {
  return (
    <div>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
      <Route path="/" element={<BookPage />} />
      <Route path="/add" element={<AddBookForm onBookAdded={()=> {}} />} />
      <Route path="/edit/:id" element={<AddBookForm onBookAdded={() =>{}} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </div>
  )
}

export default App