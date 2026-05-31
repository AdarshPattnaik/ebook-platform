import mongoose from "mongoose";

export interface Book {
  _id: string;
  title: string;
  author: mongoose.Schema.Types.ObjectId | string;
  genre: string;
  coverImage: string;
  file: string;
  createdAt: Date;
  updatedAt: Date;
}
