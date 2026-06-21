import { RequestHandler } from "express";
import * as teacherModel from "../models/teachers.model";

export const createTeacher: RequestHandler = async (req, res) => {
  try {
    const { name, email, contactNumber, subjectId } = req.body;

    if (!name || !email || !contactNumber || !subjectId) {
      res.status(400).json({
        success: false,
        message: "Name, email, contact number and subject are required",
      });
      return;
    }

    const teacher = await teacherModel.createTeacher(
      name,
      email,
      contactNumber,
      Number(subjectId)
    );

    res.status(201).json({
      success: true,
      message: "Teacher created successfully",
      data: teacher,
    });
  } catch (error: any) {
    console.error("Create teacher error:", error);

    if (error.code === "23505") {
      res.status(400).json({
        success: false,
        message: "Email already exists",
      });
      return;
    }

    if (error.code === "23503") {
      res.status(400).json({
        success: false,
        message: "Invalid subject selected",
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: "Failed to create teacher",
    });
  }
};

export const getTeachers: RequestHandler = async (req, res) => {
  try {
    const teachers = await teacherModel.getTeachers();

    res.status(201).json({
      success: true,
      data: teachers,
    });
  } catch (error) {
    console.error("Get teachers error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve teachers",
    });
  }
};