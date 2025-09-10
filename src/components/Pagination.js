import React from "react";
import  { useBookContext } from "../context/BookContext";

function Pagination({ totalItems, itemsPerPage}) {
     const {pagination,actions} = useBookContext();
     const totalPages = Math.ceil(totalItems / itemsPerPage);

     if(totalPages <= 1) return null;

     const buttons = [];
     for(let page = 1; page <= totalPages; page++){
        buttons.push(
            <button
                   key={page}
                   onClick={() => actions.setCurrentPage(page)}
                   style={{
                    marginRight: 5,
                    padding:"5px 10px",
                    backgroundColor: page === pagination.currentPage? "#1976d2" : "#eee",
                    color: page === pagination.currentPage ? "#fff" : "#000",
                    border : "none",
                    borderRadius : 3,
                    cursor: "pointer"
                   }}
                   >
                   { page}
                   </button>
              )}

              return <div style={{marginTop :20}}> {buttons}</div>;
}

export default Pagination;