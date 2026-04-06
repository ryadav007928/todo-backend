const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  logout,
} = require("../controllers/auth.controller");

const validateMiddleware = require("../middlewares/validate.middleware");
const {
  signupValidation,
  loginValidation,
} = require("../validations/auth.validation");

router.post("/signup", signupValidation, validateMiddleware, signup);
router.post("/login", loginValidation, validateMiddleware, login);
router.post("/logout", logout);

module.exports = router;