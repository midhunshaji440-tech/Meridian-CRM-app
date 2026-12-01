import Customer from '../models/Customer.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listCustomers = asyncHandler(async (req, res) => {
  const { search = '', status = '' } = req.query;
  const filter = { owner: req.user.id };
  if (status && ['Lead', 'Active', 'Inactive'].includes(status)) filter.status = status;
  if (search.trim()) {
    const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [{ name: new RegExp(escaped, 'i') }, { email: new RegExp(escaped, 'i') }, { company: new RegExp(escaped, 'i') }];
  }
  const customers = await Customer.find(filter).sort({ updatedAt: -1 });
  res.json({ customers });
});

export const getCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.findOne({ _id: req.params.id, owner: req.user.id });
  if (!customer) return res.status(404).json({ message: 'Customer not found.' });
  res.json({ customer });
});

export const createCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.create({ ...req.customerInput, owner: req.user.id });
  res.status(201).json({ message: 'Customer added.', customer });
});

export const updateCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.findOneAndUpdate({ _id: req.params.id, owner: req.user.id }, req.customerInput, { new: true, runValidators: true });
  if (!customer) return res.status(404).json({ message: 'Customer not found.' });
  res.json({ message: 'Customer updated.', customer });
});

export const deleteCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
  if (!customer) return res.status(404).json({ message: 'Customer not found.' });
  res.json({ message: 'Customer deleted.' });
});
