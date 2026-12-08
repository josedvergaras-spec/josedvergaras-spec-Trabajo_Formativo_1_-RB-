import { DataTypes } from "sequelize";
import { sequelize } from "../db/conexion.js";

export const BookModel = sequelize.define("books", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    title: {
        type: DataTypes.STRING(150),
        allowNull: false,
        validate: {
            notEmpty: true,
        },
    },
    isbn: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true,
        validate: {
            notEmpty: true,
        },
    },
    publicationYear: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: {
            min: 1000,
            max: new Date().getFullYear(),
        },
    },
    authorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "authors",
            key: "id",
        },
    },
}, {
    timestamps: true,
    tableName: "books",
});
