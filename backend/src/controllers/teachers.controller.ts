import { RequestHandler } from "express";
import * as teacherModel from "../models/teachers.model";
import { getSubjects } from "./subjects.controller";
import { findSubjectIdByName } from "../models/subjects.model";
import {
  validateEmail,
  validatePhoneNumber,
  validateRequiredString,
} from "../helpers/validation";
import { formatEmail, formatContactNumber } from "../helpers/formatValue";
import { duplicateEmail } from "../models/teachers.model";

export const createTeacher: RequestHandler = async (req, res) => {
  try {
    const { name, email, contactNumber, subject } = req.body;
    const validationError =
      validateRequiredString(name, "name", "Teacher name") ||
      validateRequiredString(email, "email", "Email") ||
      validateRequiredString(
        contactNumber,
        "contactNumber",
        "Contact number",
      ) ||
      validateRequiredString(subject, "subject", "Subject");

    if (validationError) {
      return res.status(400).json(validationError);
    }

    const formattedEmail = formatEmail(email);
    const validateEmailMessage = validateEmail(formattedEmail);
    if (validateEmailMessage) {
      res.status(400).json({
        error: validateEmailMessage,
      });
      return;
    }

    const formattedContactNumber = formatContactNumber(contactNumber);
    const validateContactNumberMessage = validatePhoneNumber(
      formattedContactNumber,
    );
    if (validateContactNumberMessage) {
      res.status(400).json({
        error: validateContactNumberMessage,
      });
      return;
    }

    const subjectId = await findSubjectIdByName(subject);
    if (!subjectId) {
      res.status(400).json({
        error: "Unable to find the subjects.",
      });
    }

    const teacher = await teacherModel.createTeacher(
      name,
      formattedEmail,
      formattedContactNumber,
      Number(subjectId),
    );

    res.status(201).json({
      data: teacher,
    });
  } catch (error: any) {
    console.error("Create teacher error:", error);

    if (error.code === "23505") {
      let errorMessage = "";
      if (error.constraint === "teachers_unique_name") {
        errorMessage = "Teacher already exists";
      }

      if (error.constraint === "classes_unique_number") {
        errorMessage = "This contact number is used.";
      }

      if (error.constraint === "classes_unique_email") {
        errorMessage = "This email is used.";
      }
      res.status(400).json({
        error: errorMessage,
      });
      return;
    }

    if (error.code === "23503") {
      res.status(400).json({
        error: "Invalid subject selected",
      });
      return;
    }

    res.status(500).json({
      error: "Failed to create teacher",
    });
  }
};

export const editTeacher: RequestHandler = async (req, res) => {
  try {
    const { id, name, email, contactNumber, subject } = req.body;
    const validationError =
      validateRequiredString(subject, "id", "Id") ||
      validateRequiredString(name, "name", "Teacher name") ||
      validateRequiredString(email, "email", "Email") ||
      validateRequiredString(
        contactNumber,
        "contactNumber",
        "Contact number",
      ) ||
      validateRequiredString(subject, "subject", "Subject");

    if (validationError) {
      return res.status(400).json(validationError);
    }

    const formattedEmail = formatEmail(email);
    const validateEmailMessage = validateEmail(formattedEmail);
    if (validateEmailMessage) {
      res.status(400).json({
        error: validateEmailMessage,
      });
      return;
    }
    const duplicateEmailCheckRes = await duplicateEmail(formattedEmail, id);
    if (duplicateEmailCheckRes) {
      res.status(400).json({
        error: "The email is being used.",
      });
    }

    const formattedContactNumber = formatContactNumber(contactNumber);
    const validateContactNumberMessage = validatePhoneNumber(
      formattedContactNumber,
    );
    if (validateContactNumberMessage) {
      res.status(400).json({
        error: validateContactNumberMessage,
      });
      return;
    }

    const duplicateNumberCheckRes = await teacherModel.duplicateNumber(
      formattedContactNumber,
      id,
    );
    if (duplicateNumberCheckRes) {
      res.status(400).json({
        error: "The contact number is being used.",
      });
    }

    const subjectId = await findSubjectIdByName(subject);
    if (!subjectId) {
      res.status(400).json({
        error: "Unable to find the subjects.",
      });
    }

    const teacher = await teacherModel.editTeacher(
      id,
      name,
      formattedEmail,
      formattedContactNumber,
      Number(subjectId),
    );

    res.status(201).json({
      data: teacher,
    });
  } catch (error: any) {
    console.error("Edit teacher error:", error);

    if (error.code === "23505") {
      let errorMessage = "";
      if (error.constraint === "teachers_unique_name") {
        errorMessage = "Teacher already exists";
      }

      if (error.constraint === "classes_unique_number") {
        errorMessage = "This contact number is used.";
      }

      if (error.constraint === "classes_unique_email") {
        errorMessage = "This email is used.";
      }
      res.status(400).json({
        error: errorMessage,
      });
      return;
    }

    if (error.code === "23503") {
      res.status(400).json({
        error: "Invalid subject selected",
      });
      return;
    }

    res.status(500).json({
      error: "Failed to create teacher",
    });
  }
};

export const getTeachers: RequestHandler = async (req, res) => {
  try {
    const teachers = await teacherModel.getTeachers();

    res.status(200).json({
      data: teachers,
    });
  } catch (error) {
    console.error("Get teachers error:", error);

    res.status(500).json({
      success: false,
      error: "Failed to retrieve teachers",
    });
  }
};
