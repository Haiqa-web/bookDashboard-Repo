import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { bookService } from "../api/bookService";
import {
  TextField,
  Button,
  MenuItem,
  Box,
  Paper,
  Typography,
} from "@mui/material";
import { toast } from "react-toastify";
import { useBookContext } from "../context/BookContext";
import { useNavigate } from "react-router-dom";

function AddBookForm({onBookAdded}){
   const { editingBook,actions} = useBookContext();
   const navigate = useNavigate();
  const { control,  handleSubmit, reset, setValue } = useForm({
    defaultValues: editingBook || {
      title: "",
      author: "",
      genre: "",
      year: "",
      status: "Available",
    },
  });

  useEffect(() => {
    if (editingBook) {
      setValue("title", editingBook.title);
      setValue("author", editingBook.author);
      setValue("genre", editingBook.genre);
      setValue("year", editingBook.year);
      setValue("status", editingBook.status);
    } else {
      reset({
        title: "",
        author: "",
        genre: "",
        year: "",
        status: "Available",
      });
    }
  }, [editingBook, setValue, reset]);

  const onSubmit = (data) => {
    if (editingBook) {
      bookService
        .update(editingBook.id, data)
        .then(() => {
          toast.success("Book updated successfully!");
          reset();
          actions.setEditingBook(null);
          onBookAdded();
          navigate("/")
        })
        .catch(() => alert("Failed to update book"));
    } else {
      bookService
        .create(data)
        .then(() => {
          toast.success("Book added successfully!");
          reset();
          onBookAdded();
          navigate("/")
        })
        .catch((err) => {
          console.log(err);
          alert("Failed to add book");
        });
    }
  };

  return (
    <Paper
      elevation={3}
      variant="elevation"
      sx={{ padding: 3,
         marginBottom: 5,
        background: "linear-gradient(to right, #e2ccccff, #c3e2e2ff)",
        transition: "0.3s",
        boxShadow: 4 ,borderRadius: 2, border: "1px solid #c1b9b9ff",
        "&:hover": {
         boxShadow: "0px 6px 25px rgba(0,0,0,0.15)", 
    }, }}
    >
      <Typography
        variant="h6"
        align="center"
        sx={{ fontWeight: "bold", marginBottom: 3,color: "#1b1d1eff",letterSpacing: 1, borderBottom: "2px solid #1976d2",
          fontSize: { xs: 22, sm: 26, md: 30 },
        }}
        gutterBottom
      >
        {editingBook ? "Edit Book" : "Add Book"}
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: 4,
        }}
      >
        
        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Title"
              size="small"
              required
              sx={{ minWidth: 150,

               }}
            />
          )}
        />
       
        <Controller
          name="author"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Author"
              required
              size="small"
              margin="dense"
              sx={{ minWidth: 150 }}
            />
          )}
        />
       

        
        <Controller
          name="genre"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Genre"
              required
              size="small"
              margin="dense"
              sx={{ minWidth: 150 }}
            />
          )}
        />
      

        
        <Controller
          name="year"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Year"
              type="number"
              required
              size="small"
              margin="dense"
              sx={{ minWidth: 150 }}
            />
          )}
        />

        
        <Controller
          name="status"
          control={control}
          defaultValue="Available"
          render={({ field }) => (
            <TextField
              {...field}
              select
              label="Status"
              required
              size="small"
              margin="dense"
              sx={{ minWidth: 150 }}
            >
              <MenuItem value="Available">Available</MenuItem>
              <MenuItem value="Issued">Issued</MenuItem>
            </TextField>
          )}
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          sx={{ height: 40 }}
        >
          {editingBook ? "Update Book" : "Add Book"}
        </Button>
      </Box>
    </Paper>
  );
}

export default AddBookForm;
