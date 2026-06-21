import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { ClassDataContext } from "./ClassDataContext";
import { classApi } from "../api/ClassApi";

import type {
  ClassItem,
  CreateClassInput,
  CreateTeacherInput,
  Level,
  Subject,
  Teacher,
} from "../type/dataTypes";

type ClassDataProviderProps = {
  children: ReactNode;
};

export default function SchoolDataProvider({
  children,
}: ClassDataProviderProps) {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [levels, setLevels] = useState<Level[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadInitialData() {
      try {
        setLoading(true);
        setError(null);

        const [classesData, teachersData, subjectsData, levelsData] =
          await Promise.all([
            classApi.getClasses(),
            classApi.getTeachers(),
            classApi.getSubjects(),
            classApi.getLevels(),
          ]);
          console.log("levelsData", levelsData)
        if (!ignore) {
          setClasses(classesData);
          setTeachers(teachersData);
          setSubjects(subjectsData);
          setLevels(levelsData);
        }
      } catch {
        if (!ignore) {
          setError("Failed to load school data.");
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
    const newTeacher = await classApi.createTeacher(data);

    setTeachers((currentTeachers) => [...currentTeachers, newTeacher]);

    return newTeacher;
  }

  async function createClass(data: CreateClassInput) {
    const newClass = await classApi.createClass(data);

    setClasses((currentClasses) => [...currentClasses, newClass]);

    return newClass;
  }

  const value = useMemo(
    () => ({
      classes,
      teachers,
      subjects,
      levels,
      loading,
      error,
      createTeacher,
      createClass,
    }),
    [classes, teachers, subjects, levels, loading, error]
  );

  return (
    <ClassDataContext.Provider value={value}>
      {children}
    </ClassDataContext.Provider>
  );
}