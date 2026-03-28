import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
 {
  name: { type: String, required: true, trim: true, minlength: 2 },
  email: {
   type: String,
   required: true,
   unique: true,
   index: true,
   lowercase: true,
   trim: true,
  },
  phone: { type: String, trim: true },
  passwordHash: { type: String, required: true, select: false },
  roles: {
   type: [{ type: String, enum: ["customer", "creator", "super_admin"] }],
   default: ["customer"],
   index: true,
  },
  status: {
   type: String,
   enum: ["active", "blocked"],
   default: "active",
   index: true,
  },
  creatorProfile: {
   isOnboarded: { type: Boolean, default: false },
   approvalStatus: {
    type: String,
    enum: ["not_applied", "pending", "approved", "rejected"],
    default: "not_applied",
    index: true,
   },
  },
  refreshToken: { type: String, select: false },
 },
 { timestamps: true },
);

export default mongoose.model("User", userSchema);
