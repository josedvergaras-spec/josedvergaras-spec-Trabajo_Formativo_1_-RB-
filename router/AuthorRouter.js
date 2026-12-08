import { Router } from "express";
import {
    getAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor,
} from "../controller/AuthorController.js";

export const authorRouter = Router();

authorRouter.get("/", getAuthors);
authorRouter.get("/:id", getAuthorById);
authorRouter.post("/", createAuthor);
authorRouter.put("/:id", updateAuthor);
authorRouter.patch("/:id", updateAuthor);
authorRouter.delete("/:id", deleteAuthor);
