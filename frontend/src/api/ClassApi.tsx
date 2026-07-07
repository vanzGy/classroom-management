import axios from "axios";
import type {
  ClassItem,
  CreateClassInput,
  CreateClassRes,
  CreateTeacherInput,
  Level,
  Subject,
  Teacher,
} from "../type/dataTypes";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

type ApiResponse<T> = {
  success: boolean;
  data: T;
};

export const classApi = {
  getClasses: async () => {
    const response = await api.get<ApiResponse<ClassItem[]>>("/classes");
    return response.data.data;
  },

  getTeachers: async () => {
    const response = await api.get<ApiResponse<Teacher[]>>("/teachers");
    return response.data.data;
  },

  getSubjects: async () => {
    const response = await api.get<ApiResponse<Subject[]>>("/subjects");
    return response.data.data;
  },

  getLevels: async () => {
    const response = await api.get<ApiResponse<Level[]>>("/levels");
    return response.data.data;
  },

  createTeacher: async (data: CreateTeacherInput) => {
    const formattedData = {
      ...data,
      email: data.email.toLocaleLowerCase(),
      contactNumber: data.contactNumber.trim(),
    };
    const response = await api.post<ApiResponse<Teacher>>(
      "/teachers",
      formattedData,
    );
    return response.data.data;
  },

  editTeacher: async (data: CreateTeacherInput) => {
    const formattedData = {
      ...data,
      email: data.email.toLocaleLowerCase(),
      contactNumber: data.contactNumber.trim(),
    };
    const response = await api.patch<ApiResponse<Teacher>>(
      "/teachers",
      formattedData,
    );
    return response.data.data;
  },

  createClass: async (data: CreateClassInput) => {
    const response = await api.post<ApiResponse<CreateClassRes>>(
      "/classes",
      data,
    );
    return response.data.data;
  },
};
