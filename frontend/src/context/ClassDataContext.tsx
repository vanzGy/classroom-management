import { createContext } from "react";
import type {
  ClassItem,
  CreateClassInput,
  CreateTeacherInput,
  Level,
  Subject,
  Teacher,
} from "../type/dataTypes";

export type ClassDataContextType = {
  classes: ClassItem[];
  teachers: Teacher[];
  subjects: Subject[];
  levels: Level[];

  loading: boolean;
  error: string | null;

  createTeacher: (data: CreateTeacherInput) => Promise<Teacher>;
  createClass: (data: CreateClassInput) => Promise<ClassItem>;
};

export const ClassDataContext = createContext<
  ClassDataContextType | undefined
>(undefined);