import { DataTypes } from "sequelize";
import { sequelize } from "../db/conexion.js";

export const AuthorModel = sequelize.define("authors", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notEmpty: true,
        },
    },
    nationality: {
        type: DataTypes.STRING(50),
        allowNull: true,
    },
    birthYear: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: {
            min: 1000,
            max: new Date().getFullYear(),
        },
    },
}, {
    timestamps: true,
    tableName: "authors",
});
