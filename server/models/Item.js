const mongoose = require('mongoose');

const CATEGORIES = [
  'Electronics',
  'ID Cards',
  'Books',
  'Bags',
  'Keys',
  'Wallets',
  'Clothing',
  'Other',
];

const itemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Item title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: CATEGORIES,
        message: 'Please select a valid category',
      },
    },
    type: {
      type: String,
      required: [true, 'Please specify whether this item is Lost or Found'],
      enum: {
        values: ['Lost', 'Found'],
        message: 'Type must be either Lost or Found',
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
    },
    contactInfo: {
      type: String,
      required: [true, 'Contact information is required'],
      trim: true,
    },
    imageUrl: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['Active', 'Resolved'],
      default: 'Active',
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

// Enables fast text search across title and description
itemSchema.index({ title: 'text', description: 'text' });

itemSchema.statics.CATEGORIES = CATEGORIES;

module.exports = mongoose.model('Item', itemSchema);
