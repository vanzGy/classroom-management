import { RequestHandler } from "express";
import * as levelModel from "../models/levels.model";

export const getLevels: RequestHandler = async (req, res) => {
  try {
    const levels = await levelModel.getLevels();

    res.status(201).json({
      success: true,
      data: levels,
    });
  } catch (error) {
    console.error("Get levels error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve levels",
    });
  }
};