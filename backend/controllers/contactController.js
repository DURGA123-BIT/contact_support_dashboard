const Contact = require("../models/Contact");

exports.createContact = async (req, res) => {
  const contact = await Contact.create(req.body);
  res.json(contact);
};

exports.getAllContacts = async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json(contacts);
};

exports.markResolved = async (req, res) => {
  const contact = await Contact.findByIdAndUpdate(req.params.id, { resolved: true }, { new: true });
  res.json(contact);
};

exports.deleteContact = async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
};
