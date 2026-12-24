const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const router = express.Router();

router.get('/login', (req, res) => {
  res.render('admin/login', {
    title: 'Admin Login',
    values: {},
    errors: []
  });
});

router.post('/login', (req, res) => {
  if (req.body.password === process.env.ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    return req.session.save(() => res.redirect('/admin/products'));
  }
  req.flash('error', 'Invalid password');
  res.status(401).render('admin/login', {
    title: 'Admin Login',
    values: {},
    errors: req.flash('error')
  });
});

router.post('/logout', (req, res, next) => {
  req.session.destroy(error => {
    if (error) return next(error);
    res.redirect('/admin/login');
  });
});

router.get('/products', async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.render('admin/list', { title: 'Admin Products', products });
  } catch (error) {
    next(error);
  }
});

router.get('/products/new', (req, res) => {
  res.render('admin/form', {
    title: 'Add Product',
    product: {},
    action: '/admin/products',
    errors: [],
    isEdit: false
  });
});

router.post('/products', async (req, res, next) => {
  try {
    await Product.create(req.body);
    req.flash('success', 'Product created');
    res.redirect('/admin/products');
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(422).render('admin/form', {
        title: 'Add Product',
        product: req.body,
        action: '/admin/products',
        errors: Object.values(error.errors).map(item => item.message),
        isEdit: false
      });
    }
    next(error);
  }
});

router.get('/products/:id/edit', async (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).render('404', { title: 'Product not found', message: 'Product not found' });
  }
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).render('404', { title: 'Product not found', message: 'Product not found' });
    }
    res.render('admin/form', {
      title: 'Edit Product',
      product,
      action: `/admin/products/${product._id}`,
      errors: [],
      isEdit: true
    });
  } catch (error) {
    next(error);
  }
});

router.post('/products/:id', async (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).render('404', { title: 'Product not found', message: 'Product not found' });
  }
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { runValidators: true, context: 'query', new: true }
    );
    if (!product) {
      return res.status(404).render('404', { title: 'Product not found', message: 'Product not found' });
    }
    req.flash('success', 'Product updated');
    res.redirect('/admin/products');
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(422).render('admin/form', {
        title: 'Edit Product',
        product: req.body,
        action: `/admin/products/${req.params.id}`,
        errors: Object.values(error.errors).map(item => item.message),
        isEdit: true
      });
    }
    if (error instanceof mongoose.Error.CastError) {
      return res.status(404).render('404', { title: 'Product not found', message: 'Product not found' });
    }
    next(error);
  }
});

router.post('/products/:id/delete', async (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).render('404', { title: 'Product not found', message: 'Product not found' });
  }
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).render('404', { title: 'Product not found', message: 'Product not found' });
    }
    req.flash('success', 'Product deleted');
    res.redirect('/admin/products');
  } catch (error) {
    next(error);
  }
});

module.exports = router;
