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
  errorMessage: string | null;

  setErrorMessage: React.Dispatch<React.SetStateAction<string | null>>;
  createTeacher: (data: CreateTeacherInput) => Promise<boolean>;
  createClass: (data: CreateClassInput) => Promise<boolean>;
  editTeacher: (data: CreateTeacherInput) => Promise<boolean>;
};

export const ClassDataContext = createContext<ClassDataContextType | undefined>(
  undefined,
);
