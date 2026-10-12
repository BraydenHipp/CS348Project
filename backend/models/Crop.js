const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
  crop_id: {
    type: Number,
    required: true
  },
  crop_name: {
    type: String,
    required: true,
    trim: true
  }
}, { timestamps: true});

module.exports = mongoose.model('Crop', cropSchema);