const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  farmer_id: {
    type: Number,
    required: true
  },
  crop_id: {
    type: Number,
    required: true
  },
  bushels: {
    type: Number,
    required: true
  }
}, { timestamps: true});

module.exports = mongoose.model('Inventory', inventorySchema);