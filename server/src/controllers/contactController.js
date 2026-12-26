const Contact = require("../models/Contact");
const { sendSuccess, sendError } = require("../utils/apiResponse");

const createContact = async (req, res, next) => {
  try {
    const contact = await Contact.create(req.body);
    return sendSuccess(res, 201, "Message received", contact);
  } catch (err) {
    next(err);
  }
};

const getContacts = async (_req, res, next) => {
  try {
    const items = await Contact.find().sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Contacts fetched", items);
  } catch (err) {
    next(err);
  }
};

const updateContactStatus = async (req, res, next) => {
  try {
    const item = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!item) return sendError(res, 404, "Contact not found");
    return sendSuccess(res, 200, "Contact updated", item);
  } catch (err) {
    next(err);
  }
};

module.exports = { createContact, getContacts, updateContactStatus };