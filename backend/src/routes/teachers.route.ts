import express from "express";
import * as teacherController from "../controllers/teachers.controller";

const router = express.Router();

router.get("/", teacherController.getTeachers);
router.post("/", teacherController.createTeacher);
router.patch("/", teacherController.editTeacher)

export default router;