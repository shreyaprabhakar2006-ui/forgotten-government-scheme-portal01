
const mongoose = require("mongoose");

const schemeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  eligibility: {
    type: String
  },

  benefits: {
    type: String
  },

  state: {
    type: String,
    default: "All India"
  },

  officialLink: {
    type: String
  }
});

const Scheme = mongoose.model("Scheme", schemeSchema);

module.exports = Scheme;
