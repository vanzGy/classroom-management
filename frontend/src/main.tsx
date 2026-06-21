import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import './index.css'
import { RouterProvider } from "react-router";
import { CssBaseline } from "@mui/material";
import { router } from "./routes/router";
import ClassDataProvider from "./context/ClassDataProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CssBaseline />
    <ClassDataProvider>
      <RouterProvider router={router} />
    </ClassDataProvider>
  </StrictMode>,
);
