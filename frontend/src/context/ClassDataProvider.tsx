import { useEffect, useState, type ReactNode } from "react";

import { ClassDataContext } from "./ClassDataContext";
import { classApi } from "../api/ClassApi";

import type {
  ApiErrorResponse,
  ClassItem,
  CreateClassInput,
  CreateTeacherInput,
  Level,
  Subject,
  Teacher,
} from "../type/dataTypes";
import axios from "axios";

type ClassDataProviderProps = {
  children: ReactNode;
};

const getErrorMessage = (err: unknown) => {
  console.log("err", err);
  if (axios.isAxiosError<ApiErrorResponse>(err)) {
    return err.response?.data?.error || "Something went wrong";
  }

  if (err instanceof Error) {
    return err.message;
  }

  return "Something went wrong";
};

export default function ClassDataProvider({
  children,
}: ClassDataProviderProps) {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [levels, setLevels] = useState<Level[]>([]);

  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadInitialData() {
      try {
        setLoading(true);
        setErrorMessage(null);

        const [classesData, teachersData, subjectsData, levelsData] =
          await Promise.all([
            classApi.getClasses(),
            classApi.getTeachers(),
            classApi.getSubjects(),
            classApi.getLevels(),
          ]);

        if (!ignore) {
          setClasses(classesData);
          setTeachers(teachersData);
          setSubjects(subjectsData);
          setLevels(levelsData);
        }
      } catch {
        if (!ignore) {
          setErrorMessage("Failed to load data.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadInitialData();

    return () => {
      ignore = true;
    };
  }, []);

  async function createTeacher(data: CreateTeacherInput) {
    try {
      const newTeacher = await classApi.createTeacher(data);
      console.log("newTeacher", newTeacher);
      setTeachers((currentTeachers) => [...currentTeachers, newTeacher]);
      return true;
    } catch (error: unknown) {
      setErrorMessage(getErrorMessage(error));
      return false;
    }
  }

  async function editTeacher(data: CreateTeacherInput) {
    try {
      const updatedTeacher = await classApi.editTeacher(data);
      setTeachers((currentTeachers) => [
        ...currentTeachers.filter(
          (teacher) => teacher.id !== updatedTeacher.id,
        ),
        updatedTeacher,
      ]);
      return true;
    } catch (error: unknown) {
      setErrorMessage(getErrorMessage(error));
      return false;
    }
  }

  async function createClass(data: CreateClassInput) {
    try {
      const formTeacherName = teachers.find(
        (teacher) => teacher.email === data.teacherEmail,
      )?.name;
      if (!formTeacherName) {
        setErrorMessage(
          "Unable to find the teacher, please check if the teacher email is correct.",
        );
        return false;
      }
      const newClass = await classApi.createClass(data);

      const formatClass: ClassItem = {
        name: newClass.name,
        level: newClass.level,
        formTeacher: {
          name: formTeacherName,
        },
      };

      setClasses((currentClasses) => [...currentClasses, formatClass]);
      return true;
    } catch (error: unknown) {
      setErrorMessage(getErrorMessage(error));
      return false;
    }
  }

  const value = {
    classes,
    teachers,
    subjects,
    levels,
    loading,
    errorMessage,
    setErrorMessage,
    createTeacher,
    editTeacher,
    createClass,
  };

  return (
    <ClassDataContext.Provider value={value}>
      {children}
    </ClassDataContext.Provider>
  );
}
