import { Router } from 'express';
import { createCustomer, deleteCustomer, getCustomer, listCustomers, updateCustomer } from '../controllers/customerController.js';
import { protect } from '../middleware/auth.js';
import { validateCustomer } from '../middleware/validate.js';

const router = Router();
router.use(protect);
router.route('/').get(listCustomers).post(validateCustomer, createCustomer);
router.route('/:id').get(getCustomer).put(validateCustomer, updateCustomer).delete(deleteCustomer);
export default router;
