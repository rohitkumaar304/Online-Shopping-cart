const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  img: String,
  imgCousins: [String],
  model: String,
  brand: String,
  price: Number,
  color: String,
  space: String,
  camera: String,
  battery: String,
  operating_system: String,
  type: String,
  isTrending: Boolean,
  description: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);

