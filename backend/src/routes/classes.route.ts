import express from "express";
import * as classController from "../controllers/classes.controller";

const router = express.Router();

router.get("/", classController.getClasses);
router.post("/", classController.createClass);

export default router;