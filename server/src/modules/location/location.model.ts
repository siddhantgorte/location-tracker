import { Schema, model } from "mongoose";

const locationSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },

    latitude: {
      type: Number,
      required: true,
    },

    longitude: {
      type: Number,
      required: true,
    },

    accuracy: {
      type: Number,
      required: true,
    },

    timestamp: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default model("Location", locationSchema);