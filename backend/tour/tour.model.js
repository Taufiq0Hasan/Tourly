const mongoose = require('mongoose');

const tourSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  travelers: { type: Number, required: true },
  date: { type: String, required: true },
  package: { type: String, required: true },
  hotel: { type: String, required: true },
  requests: { type: String }
});

module.exports = mongoose.model('Tour', tourSchema);
