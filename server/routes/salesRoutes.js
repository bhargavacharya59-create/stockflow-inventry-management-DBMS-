const express = require('express');
const router = express.Router();
const {
  createSale,
  getSales,
  getSaleById,
  deleteSale,
} = require('../controllers/salesController');
const { protect } = require('../middleware/authMiddleware');

// All sales routes are protected with JWT authentication
router.use(protect);

router.route('/')
  .post(createSale)
  .get(getSales);

router.route('/:id')
  .get(getSaleById)
  .delete(deleteSale);

module.exports = router;
