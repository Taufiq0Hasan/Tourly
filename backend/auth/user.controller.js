const User = require('./user.model');
const bcrypt = require('bcryptjs');

// Get all users
exports.getAll = async (req, res, next) => {
  try {
    const users = await User.find({}, '-password');
    res.json(users);
  } catch (err) {
    next(err);
  }
};

// Get user by ID
exports.getById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id, '-password');
    if (!user)
      return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    next(err);
  }
};

// Update user
exports.update = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const updateData = {};
    if (email) updateData.email = email;
    if (password) updateData.password = await bcrypt.hash(password, 10);

    const user = await User.findByIdAndUpdate(req.params.id, updateData, { new: true, select: '-password' });
    if (!user)
      return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    next(err);
  }
};

// Delete user
exports.delete = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user)
      return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (err) {
    next(err);
  }
};
