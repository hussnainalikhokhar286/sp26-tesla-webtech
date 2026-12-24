const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const router = express.Router();
const N = 56;
const S = (N % 4) + 4;
const L = (N % 6) + 2;

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

router.get('/', async (req, res, next) => {
  try {
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const category = typeof req.query.category === 'string' ? req.query.category : '';
    const sort = ['price_asc', 'price_desc', 'newest'].includes(req.query.sort)
      ? req.query.sort
      : 'newest';

    const filter = {};
    if (q) filter.name = { $regex: escapeRegex(q), $options: 'i' };
    if (category) filter.category = category;

    const sortOption = sort === 'price_asc'
      ? { price: 1 }
      : sort === 'price_desc'
        ? { price: -1 }
        : { createdAt: -1 };

    const [categories, total] = await Promise.all([
      Product.distinct('category'),
      Product.countDocuments(filter)
    ]);

    let page = Number.parseInt(req.query.page, 10);
    const lastPage = Math.max(1, Math.ceil(total / S));
    if (!Number.isInteger(page) || page < 1) page = 1;
    if (page > lastPage) page = lastPage;

    const products = await Product.find(filter)
      .sort(sortOption)
      .skip((page - 1) * S)
      .limit(S);

    res.render('index', {
      title: 'Tesla Shop',
      products,
      categories,
      q,
      category,
      sort,
      page,
      lastPage,
      total,
      showing: products.length,
      lowStockLimit: L
    });
  } catch (error) {
    next(error);
  }
});

router.get('/products/:id', async (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).render('404', { title: 'Product not found', message: 'Product not found' });
  }
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).render('404', { title: 'Product not found', message: 'Product not found' });
    }
    res.render('product', { title: product.name, product });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
