const { User, Store, Rating } = require("../models");

// CREATE USER (ADMIN ONLY)
exports.createUser = async (req, res) => {
 try {
  const user = await User.create(req.body);
  res.json(user);
 } catch (err) {
  res.status(500).json({ error: err.message });
 }
};

// CREATE STORE (ADMIN ONLY)
exports.createStore = async (req, res) => {
 try {
  const store = await Store.create(req.body);
  res.json(store);
 } catch (err) {
  res.status(500).json({ error: err.message });
 }
};

// GET ALL USERS
exports.getUsers = async (req, res) => {
 try {
  const users = await User.findAll();
  res.json(users);
 } catch (err) {
  res.status(500).json({ error: err.message });
 }
};

// GET ALL STORES
exports.getStores = async (req, res) => {
 try {
  const stores = await Store.findAll();
  res.json(stores);
 } catch (err) {
  res.status(500).json({ error: err.message });
 }
};

// DASHBOARD COUNTS
exports.dashboard = async (req, res) => {
 try {
  const users = await User.count();
  const stores = await Store.count();
  const ratings = await Rating.count();

  res.json({
   totalUsers: users,
   totalStores: stores,
   totalRatings: ratings
  });

 } catch (err) {
  res.status(500).json({ error: err.message });
 }
};