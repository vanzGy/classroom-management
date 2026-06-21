import { RequestHandler } from "express";
import * as classModel from "../models/classes.model";
import { findTeacherIdByEmail } from "../models/teachers.model";

export const createClass: RequestHandler = async (req, res) => {
  try {
    const { name, levelId, teacherEmail } = req.body;

    if (!name || !levelId || !teacherEmail) {
      res.status(400).json({
        success: false,
        message: "Class name, level and teacher are required",
      });
      return;
    }

    const teacherId = await findTeacherIdByEmail(teacherEmail);
    console.log("teacherId", teacherId)
    const newClass = await classModel.createClass(
      name,
      Number(levelId),
      Number(teacherId)
    );

    res.status(201).json({
      success: true,
      message: "Class created successfully",
      data: newClass,
    });
  } catch (error: any) {
    console.error("Create class error:", error);

    if (error.code === "23505") {
      res.status(400).json({
        success: false,
        message: "This teacher is already assigned to another class",
      });
      return;
    }

    if (error.code === "23503") {
      res.status(400).json({
        success: false,
        message: "Invalid level or teacher selected",
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: "Failed to create class",
    });
  }
};

export const getClasses: RequestHandler = async (req, res) => {
  try {
    const classes = await classModel.getClasses();

    res.json({
      success: true,
      data: classes,
    });
  } catch (error) {
    console.error("Get classes error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve classes",
    });
  }
};