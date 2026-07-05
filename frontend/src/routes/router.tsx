import { createBrowserRouter, Navigate } from "react-router";
import App from "../App";
import NotFoundPage from "../pages/NotFoundPage";
import ClassesPage from "../pages/class/ClassesPage";
import AddClassPage from "../pages/class/AddClassPage";
import ClassLayout from "../pages/class/ClassLayout";
import TeachersLayout from "../pages/teacher/TeachersLayout";
import TeachersPage from "../pages/teacher/TeachersPage";
import TeacherFormPage from "../pages/teacher/TeacherFormPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Navigate to="/class" replace />,
      },
      {
        path: "class",
        element: <ClassLayout />,
        children: [
          {
            index: true,
            element: <ClassesPage />,
          },
          {
            path: "create",
            element: <AddClassPage />,
          },
        ],
      },
      {
        path: "teacher",
        element: <TeachersLayout />,
        children: [
          {
            index: true,
            element: <TeachersPage />,
          },
          {
            path: "form",
            element: <TeacherFormPage />,
          },
        ],
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);
