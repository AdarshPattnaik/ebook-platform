import path from "node:path";
import fs from "node:fs";
import { NextFunction, Request, Response } from "express";
import cloudinary from "../config/cloudinary";
import createHttpError from "http-errors";
import bookModel from "./bookModel";
import { AuthRequest } from "../middlewares/authenticate";

// ===== Creating a new book =====
const createBook = async (req: Request, res: Response, next: NextFunction) => {
  const { title, genre } = req.body;

  const files = req.files as { [fieldname: string]: Express.Multer.File[] };

  // Validate required files
  if (!files || !files.coverImage || files.coverImage.length === 0) {
    return next(createHttpError(400, "Cover image is required."));
  }

  if (!files.file || files.file.length === 0) {
    return next(createHttpError(400, "Book file is required."));
  }

  // Validate file types for Cover Image:
  const coverImageMimeType = files.coverImage![0]!.mimetype.split("/").at(-1);
  const fileName = files.coverImage![0]!.filename;
  const filePath = path.resolve(
    __dirname,
    "../../public/data/uploads",
    fileName,
  );

  // Validate file types for Book File:
  const bookFileName = files.file![0]!.filename;
  const bookFilePath = path.resolve(
    __dirname,
    "../../public/data/uploads",
    bookFileName,
  );

  try {
    // Upload cover image to Cloudinary:
    const uploadResult = await cloudinary.uploader.upload(filePath, {
      filename_override: fileName,
      folder: "book-covers",
      format: coverImageMimeType as string,
    });

    // Upload book file to Cloudinary:
    const bookFileUploadResult = await cloudinary.uploader.upload(
      bookFilePath,
      {
        resource_type: "raw",
        filename_override: bookFileName,
        folder: "book-pdfs",
        format: "pdf",
      },
    );

    // Create new book document in MongoDB:
    const _req = req as AuthRequest;
    const newBook = await bookModel.create({
      title,
      genre,
      author: _req.userId,
      coverImage: uploadResult.secure_url,
      file: bookFileUploadResult.secure_url,
    });

    // Clean up local files after upload:
    try {
      await fs.promises.unlink(filePath);
      await fs.promises.unlink(bookFilePath);
    } catch (cleanupError) {
      console.error("File cleanup failed:", cleanupError);
    }

    res.status(201).json({ id: newBook._id });
  } catch (err) {
    return next(createHttpError(500, "Error uploading image."));
  }
};

const updateBook = async (req: Request, res: Response, next: NextFunction) => {
  const { title, genre } = req.body;

  const bookId = req.params.bookId as string;

  const book = await bookModel.findOne({ _id: bookId });

  if (!book) {
    return next(createHttpError(404, "Book not found"));
  }

  // Checking access:
  const _req = req as AuthRequest;
  if (book.author.toString() !== _req.userId) {
    return next(
      createHttpError(403, "You don't have permission to update this book"),
    );
  }

  const files = req.files as { [fieldname: string]: Express.Multer.File[] };
  let completeCoverImage = "";

  if (files.coverImage) {
    // Delete old cover image from Cloudinary:
    const coverFileSplits = book.coverImage.split("/");
    const coverImagePublicId =
      coverFileSplits.at(-2) + "/" + coverFileSplits.at(-1)?.split(".").at(-2);

    try {
      await cloudinary.uploader.destroy(coverImagePublicId);
    } catch (deleteError) {
      console.error("Failed to delete old cover image:", deleteError);
    }

    const fileName = files.coverImage![0]!.filename;
    const coverImageMimeType = files.coverImage![0]!.mimetype.split("/").at(-1);

    // Send files to cloudinary:
    const filePath = path.resolve(
      __dirname,
      "../../public/data/uploads/" + fileName,
    );

    completeCoverImage = fileName;
    const uploadResult = await cloudinary.uploader.upload(filePath, {
      filename_override: fileName,
      folder: "book-covers",
      format: coverImageMimeType as string,
    });

    completeCoverImage = uploadResult.secure_url;
    try {
      await fs.promises.unlink(filePath);
    } catch (unlinkError) {
      console.error("Cover image deletion failed:", unlinkError);
    }
  }

  // Check if file field exists in the request and handle file upload
  let completeFileName = "";
  if (files.file) {
    // Delete old book file from Cloudinary:
    const bookFileSplits = book.file.split("/");
    const bookFilePublicId =
      bookFileSplits.at(-2) + "/" + bookFileSplits.at(-1);

    try {
      await cloudinary.uploader.destroy(bookFilePublicId, {
        resource_type: "raw",
      });
    } catch (deleteError) {
      console.error("Failed to delete old book file:", deleteError);
    }

    const bookFilePath = path.resolve(
      __dirname,
      "../../public/data/uploads/" + files.file![0]!.filename,
    );

    const bookFileName = files.file![0]!.filename;
    completeFileName = bookFileName;

    const uploadResultPdf = await cloudinary.uploader.upload(bookFilePath, {
      resource_type: "raw",
      filename_override: completeFileName,
      folder: "book-pdfs",
      format: "pdf",
    });

    completeFileName = uploadResultPdf.secure_url;
    try {
      await fs.promises.unlink(bookFilePath);
    } catch (unlinkError) {
      console.error("Book file deletion failed:", unlinkError);
    }
  }

  const updateBook = await bookModel.findOneAndUpdate(
    {
      _id: bookId,
    },
    {
      title,
      genre,
      coverImage: completeCoverImage ? completeCoverImage : book.coverImage,
      file: completeFileName ? completeFileName : book.file,
    },
    { new: true },
  );

  res.json(updateBook);
};

// Getting List of Books:

const listBooks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const books = await bookModel.find().populate("author", "name");
    res.json(books);
  } catch (err) {
    return next(createHttpError(500, "Error while getting books."));
  }
};

// Get Single Book
const getSingleBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const bookId = req.params.bookId as string;
    const book = await bookModel
      .findOne({ _id: bookId })
      .populate("author", "name");
    if (!book) {
      return next(createHttpError(404, "Book not found"));
    }
    res.json(book);
  } catch (err) {
    return next(createHttpError(500, "Error while getting a book."));
  }
};

// Delete a book
const deleteBook = async (req: Request, res: Response, next: NextFunction) => {
  const bookId = req.params.bookId as string;

  const book = await bookModel.findOne({ _id: bookId });
  if (!book) {
    return next(createHttpError(404, "Book not found"));
  }

  // Checking access:
  const _req = req as AuthRequest;
  if (book.author.toString() !== _req.userId) {
    return next(
      createHttpError(403, "You don't have permission to update this book"),
    );
  }

  const coverFileSplits = book.coverImage.split("/");
  const coverImagePublicId =
    coverFileSplits.at(-2) + "/" + coverFileSplits.at(-1)?.split(".").at(-2);

  const bookFileSplits = book.file.split("/");
  const bookFilePublicId = bookFileSplits.at(-2) + "/" + bookFileSplits.at(-1);

  await cloudinary.uploader.destroy(coverImagePublicId);
  await cloudinary.uploader.destroy(bookFilePublicId, { resource_type: "raw" });

  await bookModel.deleteOne({ _id: bookId });

  res.sendStatus(204);
};

export { createBook, updateBook, listBooks, getSingleBook, deleteBook };
