const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  questionMr: { type: String, required: true },
  questionEn: { type: String, default: '' },
  answerMr: { type: String, required: true },
  answerEn: { type: String, default: '' },
});

const productSchema = new mongoose.Schema({
  nameMr: { type: String, required: true },
  nameEn: { type: String, default: '' },
  brand: { type: String, default: '' },
  category: { type: String, default: 'खत' },
  mainImage: { type: String, default: '' }, // base64 or URL
  images: [{ type: String }],  // array of base64/URLs
  descriptionMr: { type: String, default: '' },
  descriptionEn: { type: String, default: '' },
  whyItHappensMr: { type: String, default: '' },
  whyItHappensEn: { type: String, default: '' },
  howToControlMr: { type: String, default: '' },
  howToControlEn: { type: String, default: '' },
  questions: [questionSchema],
  displayOrder: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  showOnHomepage: { type: Boolean, default: false },
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
module.exports = Product;
