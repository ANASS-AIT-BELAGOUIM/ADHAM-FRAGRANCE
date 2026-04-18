import mongoose from "mongoose";

const sizeSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false },
);

const productSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      enum: ["Homme", "Femme", "Mixte"],
    },
    shortDescription: {
      type: String,
      required: true,
      trim: true,
    },
    longDescription: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      default: "",
      trim: true,
    },
    notes: {
      type: [String],
      default: [],
    },
    sizes: {
      type: [sizeSchema],
      validate: {
        validator: (value) => Array.isArray(value) && value.length > 0,
        message: "Au moins une taille est requise.",
      },
    },
    featured: {
      type: Boolean,
      default: false,
    },
    bestSeller: {
      type: Boolean,
      default: false,
    },
    popularity: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        ret.price = ret.sizes?.[0]?.price ?? 0;
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  },
);

export const Product = mongoose.model("Product", productSchema);
