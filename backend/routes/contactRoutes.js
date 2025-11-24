const express = require("express");
const router = express.Router();
const controller = require("../controllers/contactController");

router.post("/", controller.createContact);
router.get("/", controller.getAllContacts);
router.patch("/:id", controller.markResolved);
router.delete("/:id", controller.deleteContact);

module.exports = router;
