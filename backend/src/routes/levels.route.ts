import express from "express";
import * as levelController from "../controllers/levels.controller";

const router = express.Router();

router.get("/", levelController.getLevels);

export default router;