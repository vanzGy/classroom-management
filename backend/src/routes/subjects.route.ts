import express from "express";
import * as subjectController from "../controllers/subjects.controller";

const router = express.Router();

router.get("/", subjectController.getSubjects);

export default router;