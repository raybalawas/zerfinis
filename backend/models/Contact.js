// const mongoose = require("mongoose");
import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    message: {
      type: String,
    },
  },
  { timestamps: true }
);

// module.exports = mongoose.model("Contact", contactSchema);
const ContactModel = mongoose.model("Contact", contactSchema);
export default ContactModel;
