export type Level = {
  id: string;
  name: string;
};

export type Subject = {
  id: string;
  name: string;
};

export interface Teacher {
  id: string;
  name: string;
  email: string;
  contactNumber: string;
  subject: string;
  action: string;
}

export interface TeacherTableRow extends Teacher {
  id: string;
}

export interface FormTeacher {
  name: string;
}

export interface CreateClassRes {
  name: string;
  level: string;
  email: string;
}

export type ClassItem = {
  name: string;
  level: string;
  formTeacher: FormTeacher;
};

export type CreateTeacherInput = {
  id: string;
  name: string;
  email: string;
  contactNumber: string;
  subject: string;
};

export type CreateClassInput = {
  name: string;
  level: string;
  teacherEmail: string;
};

export interface ApiErrorResponse {
  error: string;
}
