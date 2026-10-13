const mongoose = require('mongoose');

const countySchema = new mongoose.Schema({
  county_id: {
    type: Number,
    required: true
  },
  county_name: {
    type: String,
    required: true,
    trim: true
  },
  area_sq_miles: {
    type: Number,
    required: true
  }
}, { timestamps: true});

module.exports = mongoose.model('County', countySchema);