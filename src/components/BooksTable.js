import React from "react";
import { useBookContext } from "../context/BookContext";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

function BooksTable({ books, onDelete}){
    const {actions} = useBookContext();
    const navigate = useNavigate();
    return(
    <TableContainer component={Paper} sx={{ marginTop: 3,
    boxShadow: 4 ,borderRadius: 2, border: "1px solid #c1b9b9ff",background:"linear-gradient(to right, #e1dcdcff, #ddf5f5ff)",overflowX:"auto"}}>
        <Table>
            <TableHead>
                <TableRow sx={{ 
                    backgroundColor: "#f5e9e9ff",
                    }}>
                    <TableCell sx={{ fontWeight: "bold", color: "#1976d2", fontSize:22 }}>Title</TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#1976d2", fontSize:22 }}>Author</TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#1976d2", fontSize:22 }}>Genre</TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#1976d2", fontSize:22 }}>Year</TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#1976d2", fontSize:22 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#1976d2", fontSize:22 }} align="right">Actions</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {books.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={6} align="center">
                            No books found
                        </TableCell>
                    </TableRow>
                ):(
                    books.map((b, index) => (
                        <TableRow key={b._id || index}>
                            <TableCell sx={{fontSize:15}}>{b.title}</TableCell>
                            <TableCell sx={{fontSize:15}}>{b.author}</TableCell>
                            <TableCell sx={{fontSize:15}}>{b.genre}</TableCell>
                            <TableCell sx={{fontSize:15}}>{b.year}</TableCell>
                            <TableCell sx={{fontSize:15}}>{b.status}</TableCell>
                            <TableCell align="right">
                                <Button
                                variant="outlined"
                                size="small"
                                sx={{ mr :1, fontSize: { xs: 10, sm: 12,md:15 } }}
                                onClick={() => {actions.setEditingBook(b);
                                    navigate(`/edit/${b._id}`)
                                }}
                                >
                                    Edit
                                </Button>
                                <Button
                                variant="contained"
                                color="error"
                                size="small"
                                 sx={{ mr :1, fontSize: { xs: 10, sm: 12,md:15 } }}
                                onClick={() => onDelete(b._id || b.id) }
                                >
                                    Delete
                                </Button>     
                            </TableCell>
                        </TableRow>
                    ))
                )}
            </TableBody>
        </Table>
    </TableContainer>
    );
}

export default BooksTable;