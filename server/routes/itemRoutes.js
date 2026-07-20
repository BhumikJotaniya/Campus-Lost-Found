const express = require('express');
const {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getMyPosts,
} = require('../controllers/itemController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// IMPORTANT: /my-posts must be declared before the /:id route,
// otherwise Express would treat "my-posts" as an :id value.
router.get('/my-posts', protect, getMyPosts);

router.get('/', getItems);
router.get('/:id', getItemById);
router.post('/', protect, createItem);
router.put('/:id', protect, updateItem);
router.delete('/:id', protect, deleteItem);

module.exports = router;
