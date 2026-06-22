import { RequestHandler } from "express";
import * as classModel from "../models/classes.model";
import { findTeacherIdByEmail } from "../models/teachers.model";
import { findLevelIdByName } from "../models/levels.model";
import { validateRequiredString } from "../helpers/validation";

interface classRes {
  id: string;
  name: string;
  teacherName: string;
  level: string;
}

export const createClass: RequestHandler = async (req, res) => {
  try {
    const { name, level, teacherEmail } = req.body;
    const validationError =
      validateRequiredString(name, "name", "Class name") ||
      validateRequiredString(level, "level", "Level") ||
      validateRequiredString(teacherEmail, "teacherEmail", "Teacher Email");
    if (validationError) {
      return res.status(400).json(validationError);
    }

    const levelId = await findLevelIdByName(level);
    if (!levelId) {
      res.status(400).json({
        error: "Unable to find the level.",
      });
    }
    const teacherId = await findTeacherIdByEmail(teacherEmail);
    if (!teacherId) {
      res.status(400).json({
        error: "Unable to find the teacher.",
      });
    }
    const newClass = await classModel.createClass(
      name,
      Number(levelId),
      Number(teacherId)
    );

    res.status(201).json({
      data: newClass,
    });
  } catch (error: any) {
    console.error("Create class error:", error);

    if (error.code === "23505") {
      let errorMessage = "";
      if (error.constraint === "classes_unique_class_name") {
        errorMessage = "Class name already exists";
      }

      if (error.constraint === "classes_unique_teacher_id") {
        errorMessage = "This teacher is already assigned to another class";
      }
      res.status(400).json({
        error: errorMessage,
      });
      return;
    }

    if (error.code === "23503") {
      res.status(400).json({
        error: "Invalid level or teacher selected",
      });
      return;
    }

    res.status(500).json({
      error: "Failed to create class",
    });
  }
};

export const getClasses: RequestHandler = async (req, res) => {
  try {
    const classes: classRes[] = await classModel.getClasses();
    const formattedClasses = classes.map((classItem) => ({
      name: classItem.name,
      level: classItem.level,
      formTeacher: {
        name: classItem.teacherName,
      },
    }));
    res.status(200).json({
      data: formattedClasses,
    });
  } catch (error) {
    console.error("Get classes error:", error);

    res.status(500).json({
      error: "Failed to retrieve classes",
    });
  }
};
