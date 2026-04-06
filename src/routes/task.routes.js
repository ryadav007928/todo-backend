const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const validateMiddleware = require("../middlewares/validate.middleware");
const {
  createTaskValidation,
  updateTaskValidation,
} = require("../validations/task.validation");

const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/task.controller");

router.get("/tasks", authMiddleware, getTasks);
router.post( "/tasks",authMiddleware,createTaskValidation,validateMiddleware,createTask);
router.put("/tasks/:id",authMiddleware,updateTaskValidation, validateMiddleware,updateTask);
router.delete("/tasks/:id", authMiddleware, deleteTask);

module.exports = router;