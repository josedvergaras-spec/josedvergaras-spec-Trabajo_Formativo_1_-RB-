import { Router } from "express";
import {
    getBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook,
} from "../controller/BookController.js";

export const bookRouter = Router();

bookRouter.get("/", getBooks);
bookRouter.get("/:id", getBookById);
bookRouter.post("/", createBook);
bookRouter.put("/:id", updateBook);
bookRouter.patch("/:id", updateBook);
bookRouter.delete("/:id", deleteBook);
