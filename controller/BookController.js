import { AuthorModel, BookModel } from "../models/associations.js";

const sendError = (res, error, status = 500) => {
    if (error.name === "SequelizeValidationError") {
        return res.status(400).json({
            message: "Datos invalidos",
            errors: error.errors.map((item) => item.message),
        });
    }
    if (error.name === "SequelizeUniqueConstraintError") {
        return res.status(409).json({ message: "El ISBN ya esta registrado" });
    }
    return res.status(status).json({ message: error.message || "Error interno del servidor" });
};

export const getBooks = async (req, res) => {
    try {
        const books = await BookModel.findAll({
            include: { association: "author", attributes: ["id", "name", "nationality"] },
            order: [["id", "ASC"]],
        });
        return res.status(200).json(books);
    } catch (error) {
        return sendError(res, error);
    }
};

export const getBookById = async (req, res) => {
    try {
        const book = await BookModel.findByPk(req.params.id, {
            include: { association: "author", attributes: ["id", "name", "nationality"] },
        });
        if (!book) {
            return res.status(404).json({ message: "Libro no encontrado" });
        }
        return res.status(200).json(book);
    } catch (error) {
        return sendError(res, error);
    }
};

export const createBook = async (req, res) => {
    try {
        const { title, isbn, publicationYear, authorId } = req.body;
        if (!title || !isbn || !authorId) {
            return res.status(400).json({ message: "title, isbn y authorId son requeridos" });
        }
        const author = await AuthorModel.findByPk(authorId);
        if (!author) {
            return res.status(404).json({ message: "El autor indicado no existe" });
        }
        const book = await BookModel.create({ title, isbn, publicationYear, authorId });
        return res.status(201).json(book);
    } catch (error) {
        return sendError(res, error, 400);
    }
};

export const updateBook = async (req, res) => {
    try {
        const book = await BookModel.findByPk(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Libro no encontrado" });
        }
        if (req.body.authorId) {
            const author = await AuthorModel.findByPk(req.body.authorId);
            if (!author) {
                return res.status(404).json({ message: "El autor indicado no existe" });
            }
        }
        await book.update(req.body);
        return res.status(200).json(book);
    } catch (error) {
        return sendError(res, error, 400);
    }
};

export const deleteBook = async (req, res) => {
    try {
        const book = await BookModel.findByPk(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Libro no encontrado" });
        }
        await book.destroy();
        return res.status(204).send();
    } catch (error) {
        return sendError(res, error);
    }
};
