const mongoose = require('mongoose');

const farmerSchema = new mongoose.Schema({
  farmer_id: {
    type: Number,
    required: true
  },
  farmer_name: {
    type: String,
    required: true,
    trim: true
  },
  start_year: {
    type: Number,
    required: true
  }

}, { timestamps: true});

module.exports = mongoose.model('Farmer', farmerSchema);