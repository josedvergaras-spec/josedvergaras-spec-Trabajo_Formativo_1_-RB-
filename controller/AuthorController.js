import { AuthorModel } from "../models/associations.js";

const sendError = (res, error, status = 500) => {
    if (error.name === "SequelizeValidationError") {
        return res.status(400).json({
            message: "Datos invalidos",
            errors: error.errors.map((item) => item.message),
        });
    }
    return res.status(status).json({ message: error.message || "Error interno del servidor" });
};

export const getAuthors = async (req, res) => {
    try {
        const authors = await AuthorModel.findAll({
            include: { association: "books" },
            order: [["id", "ASC"]],
        });
        return res.status(200).json(authors);
    } catch (error) {
        return sendError(res, error);
    }
};

export const getAuthorById = async (req, res) => {
    try {
        const author = await AuthorModel.findByPk(req.params.id, {
            include: { association: "books" },
        });
        if (!author) {
            return res.status(404).json({ message: "Autor no encontrado" });
        }
        return res.status(200).json(author);
    } catch (error) {
        return sendError(res, error);
    }
};

export const createAuthor = async (req, res) => {
    try {
        const { name, nationality, birthYear } = req.body;
        const author = await AuthorModel.create({ name, nationality, birthYear });
        return res.status(201).json(author);
    } catch (error) {
        return sendError(res, error, 400);
    }
};

export const updateAuthor = async (req, res) => {
    try {
        const author = await AuthorModel.findByPk(req.params.id);
        if (!author) {
            return res.status(404).json({ message: "Autor no encontrado" });
        }
        await author.update(req.body);
        return res.status(200).json(author);
    } catch (error) {
        return sendError(res, error, 400);
    }
};

export const deleteAuthor = async (req, res) => {
    try {
        const author = await AuthorModel.findByPk(req.params.id);
        if (!author) {
            return res.status(404).json({ message: "Autor no encontrado" });
        }
        await author.destroy();
        return res.status(204).send();
    } catch (error) {
        return sendError(res, error);
    }
};
