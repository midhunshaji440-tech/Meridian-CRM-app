const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(req, res, next) {
  const { name, email, password } = req.body || {};
  const errors = {};
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) errors.name = 'Name must be between 2 and 80 characters.';
  if (typeof email !== 'string' || email.length > 254 || !emailPattern.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (typeof password !== 'string' || password.length < 8 || password.length > 128) errors.password = 'Password must be 8 to 128 characters.';
  if (Object.keys(errors).length) return res.status(422).json({ message: 'Please check the highlighted fields.', errors });
  req.body.name = name.trim(); req.body.email = email.trim().toLowerCase();
  next();
}

export function validateLogin(req, res, next) {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || !emailPattern.test(email.trim()) || typeof password !== 'string' || !password || password.length > 128) {
    return res.status(422).json({ message: 'Enter a valid email and password.' });
  }
  req.body.email = email.trim().toLowerCase(); next();
}

const fields = ['name', 'email', 'company', 'phone', 'status', 'notes'];
export function validateCustomer(req, res, next) {
  const body = req.body || {};
  const errors = {};
  if (typeof body.name !== 'string' || body.name.trim().length < 2 || body.name.trim().length > 100) errors.name = 'Name must be between 2 and 100 characters.';
  if (typeof body.email !== 'string' || body.email.length > 254 || !emailPattern.test(body.email.trim())) errors.email = 'Enter a valid email address.';
  for (const key of ['company', 'phone', 'notes']) {
    if (body[key] !== undefined && typeof body[key] !== 'string') errors[key] = 'This field must be text.';
  }
  if (body.company?.length > 100) errors.company = 'Company must be 100 characters or fewer.';
  if (body.phone?.length > 30) errors.phone = 'Phone must be 30 characters or fewer.';
  if (body.notes?.length > 1000) errors.notes = 'Notes must be 1000 characters or fewer.';
  if (body.status !== undefined && !['Lead', 'Active', 'Inactive'].includes(body.status)) errors.status = 'Choose Lead, Active, or Inactive.';
  if (Object.keys(errors).length) return res.status(422).json({ message: 'Please check the highlighted fields.', errors });
  req.customerInput = Object.fromEntries(fields.filter((key) => body[key] !== undefined).map((key) => [key, typeof body[key] === 'string' && ['name', 'email'].includes(key) ? body[key].trim() : body[key]]));
  if (req.customerInput.email) req.customerInput.email = req.customerInput.email.toLowerCase();
  next();
}
