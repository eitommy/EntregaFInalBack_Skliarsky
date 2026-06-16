import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    first_name: {
      type: String,
      required: true
    },
    last_name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      unique: true,
      required: true,
      index: true
    },
    age: {
      type: Number
    },
    password: {
      type: String,
      required: true
    },
    cart: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "carts"
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user"
    }
  },
  {
    timestamps: true
  }
);

const userModel = mongoose.model("users", userSchema);

export default userModel;
