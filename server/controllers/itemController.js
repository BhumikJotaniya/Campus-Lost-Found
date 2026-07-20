const Item = require('../models/Item');

// @desc    Get all items, with optional search and filters
// @route   GET /api/items?search=&type=&category=&status=
// @access  Public
const getItems = async (req, res, next) => {
  try {
    const { search, type, category, status } = req.query;

    const query = {};

    if (search && search.trim()) {
      // Case-insensitive partial match on title (simple and beginner-friendly)
      query.title = { $regex: search.trim(), $options: 'i' };
    }

    if (type && ['Lost', 'Found'].includes(type)) {
      query.type = type;
    }

    if (category && Item.CATEGORIES.includes(category)) {
      query.category = category;
    }

    if (status && ['Active', 'Resolved'].includes(status)) {
      query.status = status;
    } else {
      // By default, only show Active items on the public browse page
      query.status = 'Active';
    }

    const items = await Item.find(query)
      .populate('postedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json({ items, count: items.length });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single item by id
// @route   GET /api/items/:id
// @access  Public
const getItemById = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id).populate('postedBy', 'name email');

    if (!item) {
      res.status(404);
      throw new Error('Item not found');
    }

    res.json({ item });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new lost/found item report
// @route   POST /api/items
// @access  Private
const createItem = async (req, res, next) => {
  try {
    const { title, description, category, type, location, date, contactInfo, imageUrl } =
      req.body;

    const item = await Item.create({
      title,
      description,
      category,
      type,
      location,
      date,
      contactInfo,
      imageUrl,
      postedBy: req.user._id,
    });

    res.status(201).json({ item });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an item (owner only)
// @route   PUT /api/items/:id
// @access  Private
const updateItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      res.status(404);
      throw new Error('Item not found');
    }

    if (item.postedBy.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('You are not authorized to edit this item');
    }

    const allowedFields = [
      'title',
      'description',
      'category',
      'type',
      'location',
      'date',
      'contactInfo',
      'imageUrl',
      'status',
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        item[field] = req.body[field];
      }
    });

    const updatedItem = await item.save();

    res.json({ item: updatedItem });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an item (owner only)
// @route   DELETE /api/items/:id
// @access  Private
const deleteItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      res.status(404);
      throw new Error('Item not found');
    }

    if (item.postedBy.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('You are not authorized to delete this item');
    }

    await item.deleteOne();

    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all items posted by the logged-in user
// @route   GET /api/items/my-posts
// @access  Private
const getMyPosts = async (req, res, next) => {
  try {
    const items = await Item.find({ postedBy: req.user._id }).sort({ createdAt: -1 });

    res.json({ items, count: items.length });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getMyPosts,
};
