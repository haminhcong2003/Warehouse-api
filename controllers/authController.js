// controllers/authController.js
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Role from "../models/role.js";
import EInvoiceError from "../common/invoice-enum.js";
const SECRET_KEY = process.env.JWT_SECRET || "your_secret_key";

// Register
export const register = async (req, res) => {
  const { username, email, password, roleId, phone } = req.body;
  if (!username || !password) {
    return res.status(400).json({ statusCode: 400,  message: EInvoiceError.USERNAMEPASSWORD });
  }
  if (!email) {
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.EMAIL });
    }
  if (!phone) {
  return res.status(400).json({ statusCode: 400, message: EInvoiceError.PHONE });
}
  const role = await Role.findByPk(roleId);
  if (!role) {
    return res.status(400).json({ statusCode: 400, message: EInvoiceError.ROLE });
  }
  try {
    const user = await User.findOne({ where: { username } });
    if (user) {
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.USER });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    if (!emailRegex.test(email)) { 
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.EMAILREGEX });
    }
    const userEmail = await User.findOne({ where: { email } });
    if (userEmail) {
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.USEREMAIL });
    }
    const phoneRegex = /^[0-9]{9,11}$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.PHONEREGEX });
    }
    const userPhone = await User.findOne({ where: { phone } });
    if (phone && userPhone) {
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.USERPHONE } );
    }
    const hashed = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      username,
      email,
      password: hashed,
      roleId: roleId ,
      phone,
    });

    res.status(201).json({ statusCode: 201, message: EInvoiceError.CREATEDUSER , userId: newUser.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, message: EInvoiceError.ERROR } );
  }
};

// Login
export const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ where: { username },
    include: [{ model: Role, as: "role" }]
   });
    if (!user) {
      return res.status(401).json({ statusCode: 401, message: EInvoiceError.LOGINUP });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ statusCode: 401, message: EInvoiceError.LOGINUP });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role.name },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, message: EInvoiceError.ERROR } );
  }
};
