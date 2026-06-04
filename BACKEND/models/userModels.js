import db from "../config/database.js";

//get all students
export const getAllStudents = async () => {
  return await db.selectFrom("students").selectAll().execute();
};

//get student by id
export const getStudentsById = async (student_id) => {
  return await db
    .selectFrom("students")
    .where("student_id", "=", student_id)
    .selectAll()
    .executeTakeFirst();
};
