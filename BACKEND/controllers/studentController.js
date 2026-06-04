import * as StudentModel from "../models/userModels.js";

export const getAllStudents = async (req, res) => {
  const students = await StudentModel.getAllStudents();

  res.json(students);
};

export const getStudentsById = async (req, res) => {
  const student_id = req.params.student_id;
  const students = await StudentModel.getStudentsById(student_id);

  res.json(students);
};
