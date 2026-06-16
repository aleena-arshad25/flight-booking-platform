const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePassword = (password) => {
  // At least 8 characters, at least one uppercase, one lowercase, one number
  const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
  return re.test(password);
};

const validatePhone = (phone) => {
  const re = /^\+?[\d\s-]{10,}$/;
  return re.test(phone);
};

const validateDate = (date) => {
  const d = new Date(date);
  return d instanceof Date && !isNaN(d);
};

const validateFutureDate = (date) => {
  const d = new Date(date);
  const today = new Date();
  return d instanceof Date && !isNaN(d) && d > today;
};

const validatePastDate = (date) => {
  const d = new Date(date);
  const today = new Date();
  return d instanceof Date && !isNaN(d) && d < today;
};

module.exports = {
  validateEmail,
  validatePassword,
  validatePhone,
  validateDate,
  validateFutureDate,
  validatePastDate,
};
