import express from "express";
import {
  getAllStudents,
  getStudentsById,
} from "../controllers/studentController.js";

const router = express.Router();

router.get("/", getAllStudents);
router.get("/studentbyid/:student_id", getStudentsById);

export default router;
