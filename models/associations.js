import { AuthorModel } from "./AuthorModel.js";
import { BookModel } from "./BookModel.js";

AuthorModel.hasMany(BookModel, {
    foreignKey: "authorId",
    as: "books",
    onDelete: "CASCADE",
});

BookModel.belongsTo(AuthorModel, {
    foreignKey: "authorId",
    as: "author",
});

export { AuthorModel, BookModel };
