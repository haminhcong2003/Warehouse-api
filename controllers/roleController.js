import Role from "../models/role.js";
import { EInvoiceError } from "../common/invoice-enum.js";
// Get all roles
export const getAllRole = async (req, res) => {
  try {
    const role = await Role.findAll();
    if (role.length === 0) {
      return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDROLE });
    }
    res.json(role);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Get role by ID
export const getRoleById = async (req, res) => {
  try {
    const role = await Role.findByPk(req.params.id);
    if (!role) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDROLE });
    res.json(role);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Create new role
export const createRole = async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ statusCode: 400, message: EInvoiceError.CREATEDROLENAME });

  try {
    const existingRole = await Role.findOne({ where: { name } });
    if (existingRole) {
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.ROLEEXITS } );
    }

    const newRole = await Role.create({ name});
    res.status(201).json(newRole);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Update role
export const updateRole = async (req, res) => {
  const { name} = req.body;
  try {
    const role = await Role.findByPk(req.params.id);
    if (!role) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDROLE });

    await role.update({ name});
    res.json({ message: EInvoiceError.UPDATEROLE , role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Delete role
export const deleteRole = async (req, res) => {
  try {
    const role = await Role.findByPk(req.params.id);
    if (!role) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDROLE });

    await role.destroy();
    res.json({ message: EInvoiceError.DELETEROLE });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};
