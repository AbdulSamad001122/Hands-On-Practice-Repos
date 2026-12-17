import mongoose, { Schema } from "mongoose";

export interface ITodo {
  name: string;
  status: boolean;
}

const todoSchema = new Schema<ITodo>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const Todo = mongoose.model<ITodo>("Todo", todoSchema);
