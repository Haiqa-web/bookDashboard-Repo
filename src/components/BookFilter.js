import React from "react";
import { TextField,FormControl, InputLabel, Select,MenuItem, Box } from "@mui/material";
import { useBookContext } from "../context/BookContext";

function BookFilter() {
    const { filters,actions } = useBookContext();
    return (
        <Box sx={{ display: 'flex',alignItems:"center",gap: 2, mb: 2, flexWrap: 'wrap', background:"linear-gradient(to right, #e1dcdcff, #ddf5f5ff)", boxShadow: 4 ,borderRadius: 2, border: "1px solid #c1b9b9ff",height:60,
         width: '100%', overflow:"auto"}}>
            <TextField
                label="Search by title or author"
                variant="outlined"
                size="small"
                value={filters.searchText}
                onChange={(e) => actions.setSearchText(e.target.value)}
                sx={{ ml:2,flex: { xs: '1 1 100%', sm: '0 0 200px' } }}
                
            />

               <FormControl size="small" sx={{ flex: { xs: '1 1 100%', sm: '0 0 120px' } }}>
                <InputLabel>Genre</InputLabel>
                <Select
                    value={filters.genreFilter}
                    label="Genre"
                    onChange={(e) => actions.setGenreFilter(e.target.value)}
                >
               <MenuItem value="">All Genres</MenuItem>
               <MenuItem value="Fantasy">Fantasy</MenuItem>
               <MenuItem value="Science Fiction">Science Fiction</MenuItem>
               <MenuItem value="Classic">Classic</MenuItem>
               <MenuItem value="Romance">Romance</MenuItem>
               </Select>
               </FormControl>


               <FormControl size="small" sx={{ flex: { xs: '1 1 100%', sm: '0 0 120px' } }}>
                 <InputLabel>Status</InputLabel>
               <Select value={filters.statusFilter} 
               label="status"
               onChange={(e)=> actions.setStatusFilter(e.target.value)} >
               <MenuItem value="">All Status</MenuItem>
               <MenuItem value="Available">Available</MenuItem>
               <MenuItem value="Issued">Issued</MenuItem>
               </Select>
               </FormControl>
        </Box>
    );
}

export default BookFilter;