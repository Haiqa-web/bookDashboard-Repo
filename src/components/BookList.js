import React from "react";

function BookList ({ currentBooks, onEdit, onDelete}) {
    if(!currentBooks || currentBooks.length === 0) return <p>No books found</p>;

    return (
        
                <ul>
                    {currentBooks.map((b) =>(
                        <li key={b._id} style={{marginBottom : 10}}>
                            {b.title} - {b.author} - {b.genre} - {b.year} - {b.status}

                            <button 
                            style={{marginLeft:10}}
                            onClick={() => onEdit(b)}
                            >                            
                            Edit
                            </button>
                            <button style={{marginLeft: 10}} onClick={() => onDelete(b._id)}>
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
        
    )
}

export default BookList;