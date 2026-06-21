export interface TeacherRes {
  name: string;
  subject: string;
  email: string;
  contactNumber: string;
}

export interface ClassRes {
  level: string;
  name: string;
  teacherEmail: string;
}

export interface ErrorResponse {
  success: false;
  message: string;
  error?: string;
}
