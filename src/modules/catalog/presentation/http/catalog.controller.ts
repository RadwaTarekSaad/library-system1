import type { RequestHandler } from "express";

import { AddBookHandler } from "../../application/use-cases/commands/add-book/add-book.handler.js";
import { GetBooksHandler } from "../../application/use-cases/queries/get-books/get-books.handler.js";
import { GetBookByIdHandler } from "../../application/use-cases/queries/get-book-by-id/get-book-by-id.handler.js";
import { UpdateBookHandler } from "../../application/use-cases/commands/update-book/update-book.handler.js";
export class CatalogController {
  constructor(
    private readonly addBookHandler: AddBookHandler,
     private readonly getBooksHandler: GetBooksHandler,
     private readonly getBookByIdHandler: GetBookByIdHandler,
      private readonly updateBookHandler: UpdateBookHandler
  ) {}

  addBook: RequestHandler = async (req, res, next) => {
    try {
      const book = await this.addBookHandler.execute(req.body);

      res.status(201).json({
        message: "Book created successfully",
       data: {
    id: book.id,
    title: book.title,
    description: book.description,
    isbn: book.isbn,
    publishedYear: book.publishedYear,
    authorIds: book.authorIds,
    createdAt: book.createdAt,
    updatedAt: book.updatedAt,
  }
      });
    } catch (error) {
      next(error);
    }
  };


  getBooks: RequestHandler = async (req, res, next) => {
  try {
    const books = await this.getBooksHandler.execute();

    res.status(200).json({
      message: "Books retrieved successfully",
      data: books.map((book) => ({
        id: book.id,
        title: book.title,
        description: book.description,
        isbn: book.isbn,
        publishedYear: book.publishedYear,
        authorIds: book.authorIds,
        createdAt: book.createdAt,
        updatedAt: book.updatedAt,
      })),
    });
  } catch (error) {
    next(error);
  }
};


getBookById: RequestHandler = async (req, res, next) => {
  try {
    const book = await this.getBookByIdHandler.execute(req.params.id as string);

    res.status(200).json({
      message: "Book retrieved successfully",
      data: {
        id: book.id,
        title: book.title,
        description: book.description,
        isbn: book.isbn,
        publishedYear: book.publishedYear,
        authorIds: book.authorIds,
        createdAt: book.createdAt,
        updatedAt: book.updatedAt,
      },
    });
  } catch (error) {
    next(error);
  }
};


updateBook: RequestHandler = async (req, res, next) => {
  try {
    const book = await this.updateBookHandler.execute({
      id: req.params.id as string,
      ...req.body,
    });

    res.status(200).json({
      message: "Book updated successfully",
      data: {
        id: book.id,
        title: book.title,
        description: book.description,
        isbn: book.isbn,
        publishedYear: book.publishedYear,
        authorIds: book.authorIds,
        createdAt: book.createdAt,
        updatedAt: book.updatedAt,
      },
    });
  } catch (error) {
    next(error);
  }
};
}