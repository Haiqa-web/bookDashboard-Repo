import axios from "axios";

const api = axios.create({
    baseURL : "http://localhost:5000",
    headers: {"Content-Type": "application/json"},
})

export const bookService = {
    getAll: () => api.get("/books"),
    create: (book) => api.post("/books", book),
    update: (id, book) => api.put(`/books/${id}`, book),
    remove: (id) => api.delete(`/books/${id}`),
};
