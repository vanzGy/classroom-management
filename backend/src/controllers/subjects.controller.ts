import { RequestHandler } from "express";
import * as subjectModel from "../models/subjects.model";

export const getSubjects: RequestHandler = async (req, res) => {
  try {
    const subjects = await subjectModel.getSubjects();

    res.status(201).json({
      success: true,
      data: subjects,
    });
  } catch (error) {
    console.error("Get subjects error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve subjects",
    });
  }
};