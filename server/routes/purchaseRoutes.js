const express = require('express');
const router = express.Router();
const {
  createPurchase,
  getPurchases,
  getPurchaseById,
  deletePurchase,
} = require('../controllers/purchaseController');
const { protect } = require('../middleware/authMiddleware');

// All purchase routes are protected with JWT authentication
router.use(protect);

router.route('/')
  .post(createPurchase)
  .get(getPurchases);

router.route('/:id')
  .get(getPurchaseById)
  .delete(deletePurchase);

module.exports = router;
