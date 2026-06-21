import { useContext } from "react";
import { ClassDataContext } from "../context/ClassDataContext";

export function useClassData() {
  const context = useContext(ClassDataContext);

  if (!context) {
    throw new Error("useSchoolData must be used inside SchoolDataProvider");
  }

  return context;
}