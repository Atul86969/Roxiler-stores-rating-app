const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

exports.register = async (req, res) => {
 try {
  const { name, email, password, address, role } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
   name,
   email,
   password: hashedPassword,
   address,
   role
  });

  res.json({ message: "User created", user });

 } catch (err) {
  res.status(500).json({ error: err.message });
 }
};

exports.login = async (req, res) => {
 try {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });

  if (!user) return res.status(400).json({ message: "User not found" });

  const match = await bcrypt.compare(password, user.password);

  if (!match) return res.status(400).json({ message: "Wrong password" });

  const token = jwt.sign(
   { id: user.id, role: user.role },
   process.env.JWT_SECRET,
   { expiresIn: "1d" }
  );

  res.json({ token, role: user.role });

 } catch (err) {
  res.status(500).json({ error: err.message });
 }
};