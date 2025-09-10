import React, {useState} from "react";
import { bookService } from "../api/bookService";
import AddBookForm from "../components/AddBookForm";
import BookFilter from "../components/BookFilter";
import Pagination from "../components/Pagination";
import BooksTable from "../components/BooksTable";
import {Skeleton, Box} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useBookContext } from "../context/BookContext";

function BookPage() {
   
    const itemsPerPage = 10;

    const {
       filters: { searchText, genreFilter, statusFilter },
       pagination: { currentPage },
    } = useBookContext();

      const {
        data: bookList = [],
        isLoading,
        isError,
        refetch,
       } = useQuery({
        queryKey : ["books"], 
        queryFn:() => bookService.getAll().then((res) => res.data),
        });

    const handleDelete = (id) => {
        if(window.confirm("Are you sure you want to delete this book?")){
            bookService.remove(id)
              .then(() => {
                toast.success("Book deleted successfully!")
                refetch();
              })
              .catch(() => alert("Failed to delete book"))
        }
    };

    const filteredBooks = bookList.filter((b) =>{
        const matchesSearch = 
          b.title.toLowerCase().includes(searchText.toLowerCase()) ||
          b.author.toLowerCase().includes(searchText.toLowerCase());
        const matchesGenre = genreFilter ? b.genre === genreFilter : true;  
        const matchesStatus = statusFilter ? b.status === statusFilter : true;  
        return matchesSearch && matchesGenre && matchesStatus;
    })

    
     
     const indexOfLastItem = currentPage * itemsPerPage;
     const indexOfFirstItem = indexOfLastItem - itemsPerPage;
     const currentBooks = filteredBooks.slice(indexOfFirstItem, indexOfLastItem)

     if (isLoading) {
  return (
    <Box sx={{ padding: 2 }}>
      <Skeleton variant="text" height={40} width={200} sx={{ mb: 2 }} />
      {[...Array(10)].map((_, i) => (
        <Box key={i} sx={{ display: "flex", gap: 2, mb: 1 }}>
          <Skeleton variant="rectangular" width={150} height={30} animation="wave"/>
          <Skeleton variant="rectangular" width={150} height={30} animation="wave"/>
          <Skeleton variant="rectangular" width={150} height={30} animation="wave"/>
          <Skeleton variant="rectangular" width={150} height={30} animation="wave" />
          <Skeleton variant="rectangular" width={150} height={30} animation="wave" />
          <Skeleton variant="rectangular" width={100} height={30} animation="wave" />
        </Box>
      ))}
    </Box>
  );
  
}

 if (isError) return <h3 style={{ color: "red" }}>Failed to fetch books</h3>


    return(
        <div style={{ padding: 30,color:"#0b59a7ff"}}>
            <h2 style={{fontSize: "33px"}}>Books ({filteredBooks.length})</h2>

              <div style={{ marginTop: 20, marginBottom: 20 }}>
                 <AddBookForm onBookAdded={refetch} />
               </div>
             <BookFilter/>

             <BooksTable 
                books={currentBooks}
                onDelete={handleDelete}
                />

                <Pagination
               totalItems={filteredBooks.length}
               itemsPerPage={itemsPerPage}
               />            
        </div>
    );
}

export default BookPage;