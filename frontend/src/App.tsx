import { Box } from "@mui/material";
import { Outlet } from "react-router";
import Header from "./components/Header";

function App() {
  return (
    <Box sx={{
        minHeight: "100vh",
        minWidth: "100vw",
        display: "flex",
        flexDirection: "column",
    }}>
      <Header />

      <Box
        sx={{
        flex: 1,
          p: 3,
          backgroundColor: "lightgrey",

        }}
      >
        <Box>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

export default App;
