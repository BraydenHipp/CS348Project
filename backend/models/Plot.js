const mongoose = require('mongoose');

const plotSchema = new mongoose.Schema( {
  acreage: {
    type: Number,
    required: true
  },
  crop_id: {
    type: Date,
    required: true
  }, 
  farmer_id: {
    type: Number,
    required: true
  },
  total_bushels: {
    type: Number,
    required: true
  },
  harvest_date: {
    type: Date,
    required: true
  },
  planting_date: {
    type: Date,
    required: true
  },
  county_id: {
    type: Number,
    required: true
  },
  plot_id: {
    type: Number,
    required: true
  }
  
}, { timestamps: true});

module.exports = mongoose.model('Plot', plotSchema);