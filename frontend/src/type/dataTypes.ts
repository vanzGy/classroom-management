export type Level = {
  id: string;
  name: string;
};

export type Subject = {
  id: string;
  name: string;
};

export interface Teacher {
  name: string;
  email: string;
  contactNumber: string;
  subject: string;
};

export interface TeacherTableRow extends Teacher {
  id: string
}

export interface FormTeacher {
    name: string
}


export type ClassItem = {
  name: string;
  levelName: string;
  teacherName: FormTeacher;
};

export type CreateTeacherInput = {
  name: string;
  email: string;
  contactNumber: string;
  subjectId: string;
};

export type CreateClassInput = {
  name: string;
  levelId: string;
  teacherEmail: string;
};