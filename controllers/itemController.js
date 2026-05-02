const Item = require('../models/Item');

const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

exports.getItems = asyncHandler(async (req, res) => {
  const items = await Item.find({});
  res.json(items);
});

exports.getItem = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error('Item not found');
  }
  res.json(item);
});

exports.createItem = asyncHandler(async (req, res) => {
  const item = await Item.create(req.body);
  res.status(201).json(item);
});

exports.updateItem = asyncHandler(async (req, res) => {
  const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!item) {
    res.status(404);
    throw new Error('Item not found');
  }

  res.json(item);
});

exports.deleteItem = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error('Item not found');
  }

  await item.deleteOne();
  res.json({ message: 'Item deleted' });
});
