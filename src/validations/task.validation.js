const { body } = require("express-validator");

const createTaskValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("dueDate")
    .optional({ nullable: true, checkFalsy: true })
    .isISO8601()
    .withMessage("Due date must be a valid date"),

  body("status")
    .optional()
    .isIn(["pending", "completed"])
    .withMessage("Status must be either pending or completed"),
];

const updateTaskValidation = [
  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("dueDate")
    .optional({ nullable: true, checkFalsy: true })
    .isISO8601()
    .withMessage("Due date must be a valid date"),

  body("status")
    .optional()
    .isIn(["pending", "completed"])
    .withMessage("Status must be either pending or completed"),
];

module.exports = {
  createTaskValidation,
  updateTaskValidation,
};