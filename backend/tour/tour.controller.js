const Tour = require("./tour.model");

// Create a tour booking
exports.create = async (req, res, next) => {
  try {
    const { name, email, phone, travelers, date, package, hotel } = req.body;
    if (!name || !email || !phone || !travelers || !date || !package || !hotel)
      return res
        .status(400)
        .json({ error: "All required fields must be provided" });

    const tour = new Tour(req.body);
    await tour.save();
    console.log(tour, "tour");
    res.status(201).json(tour);
  } catch (err) {
    next(err);
  }
};

// Get all tours
exports.getAll = async (req, res, next) => {
  try {
    const tours = await Tour.find();
    res.json(tours);
  } catch (err) {
    next(err);
  }
};

// Get tour by ID
exports.getById = async (req, res, next) => {
  try {
    const tour = await Tour.findById(req.params.id);
    if (!tour) return res.status(404).json({ error: "Tour not found" });
    res.json(tour);
  } catch (err) {
    next(err);
  }
};

// Update tour
exports.update = async (req, res, next) => {
  try {
    const tour = await Tour.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!tour) return res.status(404).json({ error: "Tour not found" });
    res.json(tour);
  } catch (err) {
    next(err);
  }
};

// Delete tour
exports.delete = async (req, res, next) => {
  try {
    const tour = await Tour.findByIdAndDelete(req.params.id);
    if (!tour) return res.status(404).json({ error: "Tour not found" });
    res.json({ message: "Tour deleted" });
  } catch (err) {
    next(err);
  }
};
